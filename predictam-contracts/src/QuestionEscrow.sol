// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

import {IForecastRegistryView, IResolutionManagerView, ForecastView, ResolutionView} from "./interfaces/PredictAM.sol";

/// @title QuestionEscrow
/// @notice Holds sponsor USDC per question and releases it in stages.
///         Payments depend on delivery and timing, never on outcome (Yes/No).
contract QuestionEscrow is AccessControl, Pausable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    bytes32 public constant ESCROW_OPERATOR_ROLE =
        keccak256("ESCROW_OPERATOR_ROLE");
    bytes32 public constant PAUSER_ROLE = keccak256("PAUSER_ROLE");

    // Mirror DB `payout_kind` enum (spec §6.1).
    enum PayoutKind {
        CreatorFirst,
        CreatorSecond,
        Oracle,
        GasPool,
        Treasury,
        Refund
    }

    // Mirror DB `sponsorship_status` (spec §6.2).
    enum Status {
        PendingFunding,
        Funded,
        Active,
        Completed,
        Refunded
    }

    struct SplitBps {
        uint16 creatorFirst;
        uint16 creatorSecond;
        uint16 oracle;
        uint16 gasPool;
        uint16 treasury;
    }

    struct Escrow {
        address sponsor;
        address creator;
        address treasury;
        address gasPool;
        uint256 fee; // USDC amount (verify decimals on Arc, §2.2)
        SplitBps split;
        Status status;
        uint256 forecastId; // 0 until linked
        uint64 fundedAt; // starts the sponsor-timeout clock
        bool opened;
        bool creatorFirstPaid;
        bool creatorSecondPaid;
        bool oraclePaid;
        bool gasPoolPaid;
        bool treasuryPaid;
    }

    IERC20 public immutable usdc;
    IForecastRegistryView public immutable registry;
    IResolutionManagerView public immutable resolution;

    uint64 public openTimeout = 30 days;

    uint256 public nextEscrowId = 1;
    mapping(uint256 => Escrow) private _escrows;

    event EscrowCreated(
        uint256 indexed escrowId,
        address indexed sponsor,
        address indexed creator,
        uint256 fee,
        SplitBps split,
        bytes32 questionRef
    );
    event EscrowFunded(uint256 indexed escrowId, uint256 amount);
    event EscrowLinked(uint256 indexed escrowId, uint256 indexed forecastId);
    event PayoutReleased(
        uint256 indexed escrowId,
        PayoutKind kind,
        address indexed payee,
        uint256 amount
    );
    event EscrowStatusChanged(uint256 indexed escrowId, Status from, Status to);

    constructor(
        address admin,
        address usdc_,
        IForecastRegistryView registry_,
        IResolutionManagerView resolution_
    ) {
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        usdc = IERC20(usdc_);
        registry = registry_;
        resolution = resolution_;
    }

    // ---------------------------------------------------------------------
    // Creation & funding
    // ---------------------------------------------------------------------

    function createEscrow(
        address sponsor,
        address creator,
        address treasury,
        address gasPool,
        uint256 fee,
        SplitBps calldata split,
        bytes32 questionRef
    )
        external
        onlyRole(ESCROW_OPERATOR_ROLE)
        whenNotPaused
        returns (uint256 escrowId)
    {
        require(fee > 0, "fee=0");
        require(
            sponsor != address(0) &&
                creator != address(0) &&
                treasury != address(0) &&
                gasPool != address(0),
            "payee=0"
        );
        require(
            uint256(split.creatorFirst) +
                split.creatorSecond +
                split.oracle +
                split.gasPool +
                split.treasury ==
                10_000,
            "split!=10000"
        );

        escrowId = nextEscrowId++;
        Escrow storage e = _escrows[escrowId];
        e.sponsor = sponsor;
        e.creator = creator;
        e.treasury = treasury;
        e.gasPool = gasPool;
        e.fee = fee;
        e.split = split;
        e.status = Status.PendingFunding;
        emit EscrowCreated(escrowId, sponsor, creator, fee, split, questionRef);
    }

    function fund(uint256 escrowId) external nonReentrant whenNotPaused {
        Escrow storage e = _escrows[escrowId];
        require(msg.sender == e.sponsor, "not sponsor");
        require(e.status == Status.PendingFunding, "wrong state");

        e.status = Status.Funded;
        e.fundedAt = uint64(block.timestamp);
        emit EscrowStatusChanged(
            escrowId,
            Status.PendingFunding,
            Status.Funded
        );

        usdc.safeTransferFrom(msg.sender, address(this), e.fee); // state-before-call
        emit EscrowFunded(escrowId, e.fee);
    }

    function linkQuestion(
        uint256 escrowId,
        uint256 forecastId
    ) external onlyRole(ESCROW_OPERATOR_ROLE) {
        Escrow storage e = _escrows[escrowId];
        require(e.forecastId == 0, "already linked");
        require(forecastId != 0, "id=0");
        ForecastView memory f = registry.get(forecastId); // reverts if unknown
        require(f.creator == e.creator, "creator mismatch");
        e.forecastId = forecastId;
        emit EscrowLinked(escrowId, forecastId);
    }

    // ---------------------------------------------------------------------
    // Opening (pays creator_first)
    // ---------------------------------------------------------------------

    function markOpened(
        uint256 escrowId
    ) external onlyRole(ESCROW_OPERATOR_ROLE) nonReentrant {
        Escrow storage e = _escrows[escrowId];
        require(e.status == Status.Funded, "not funded");
        require(e.forecastId != 0, "not linked");
        require(!e.opened, "already opened");

        registry.get(e.forecastId); // existence check

        e.opened = true;
        e.status = Status.Active;
        emit EscrowStatusChanged(escrowId, Status.Funded, Status.Active);

        uint256 amt = (e.fee * e.split.creatorFirst) / 10_000;
        e.creatorFirstPaid = true;
        usdc.safeTransfer(e.creator, amt);
        emit PayoutReleased(escrowId, PayoutKind.CreatorFirst, e.creator, amt);
    }

    // ---------------------------------------------------------------------
    // Refunds (before open only)
    // ---------------------------------------------------------------------

    function refundBeforeOpen(
        uint256 escrowId
    ) external onlyRole(ESCROW_OPERATOR_ROLE) nonReentrant {
        Escrow storage e = _escrows[escrowId];
        require(e.status == Status.Funded, "not funded");
        require(!e.opened, "opened");
        _refund(escrowId, e);
    }

    function refundSponsorTimeout(uint256 escrowId) external nonReentrant {
        Escrow storage e = _escrows[escrowId];
        require(msg.sender == e.sponsor, "not sponsor");
        require(e.status == Status.Funded, "not funded");
        require(!e.opened, "opened");
        require(
            block.timestamp >= uint256(e.fundedAt) + openTimeout,
            "too early"
        );
        _refund(escrowId, e);
    }

    function _refund(uint256 escrowId, Escrow storage e) internal {
        Status from = e.status;
        e.status = Status.Refunded;
        emit EscrowStatusChanged(escrowId, from, Status.Refunded);
        uint256 amt = e.fee;
        e.fee = 0;
        usdc.safeTransfer(e.sponsor, amt);
        emit PayoutReleased(escrowId, PayoutKind.Refund, e.sponsor, amt);
    }

    // ---------------------------------------------------------------------
    // Release on final — one payout at a time (C7), one event each.
    // Intentionally stubbed: depends on D-E2 (invalid) and D-E4 (final split).
    // ---------------------------------------------------------------------

    // NOTE: the caller that releases the LAST remaining slice is also
    // responsible for transitioning status -> Completed. Do not add a
    // separate `complete()` — it would let the last payout be skipped and
    // break invariant #1 (sum of payouts == fee).
    function releaseCreatorSecond(uint256 escrowId) external nonReentrant {
        revert("TODO: D-E4 split + D-E2 invalid rule not signed off");
    }

    function releaseOracle(uint256 escrowId) external nonReentrant {
        revert(
            "TODO: read finalOutcome/proposer from ResolutionManager; D-E2 not signed off"
        );
    }

    function releaseGasPool(uint256 escrowId) external nonReentrant {
        revert("TODO: D-E2 not signed off");
    }

    function releaseTreasury(uint256 escrowId) external nonReentrant {
        revert("TODO: D-E2 not signed off; dust-to-treasury rounding");
    }

    // ---------------------------------------------------------------------
    // Views & admin
    // ---------------------------------------------------------------------

    function get(uint256 escrowId) external view returns (Escrow memory) {
        return _escrows[escrowId];
    }

    function pause() external onlyRole(PAUSER_ROLE) {
        _pause();
    }
    function unpause() external onlyRole(DEFAULT_ADMIN_ROLE) {
        _unpause();
    }
}
