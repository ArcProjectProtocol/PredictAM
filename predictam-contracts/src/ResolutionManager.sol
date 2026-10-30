// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";

import {IForecastRegistryView, ForecastView, ResolutionView} from "./interfaces/PredictAM.sol";

/// @title ResolutionManager
/// @notice Records proposed results, dispute windows, appeals and finals.
contract ResolutionManager is AccessControl {
    bytes32 public constant ORACLE_ROLE = keccak256("ORACLE_ROLE");
    bytes32 public constant RELAYER_ROLE = keccak256("RELAYER_ROLE");

    enum Outcome {
        None,
        Yes,
        No,
        Invalid
    }
    enum Final {
        None,
        Yes,
        No,
        Invalid
    } // kept separate from Outcome per §5.1

    struct Resolution {
        Outcome proposedOutcome;
        address proposer;
        bytes32 evidenceHash;
        string evidenceCid;
        uint64 proposedAt;
        uint64 disputeEndsAt;
        bool disputed;
        Final finalOutcome;
        uint64 finalAt;
    }

    IForecastRegistryView public immutable registry;
    uint64 public disputeWindow = 48 hours;

    mapping(uint256 => Resolution) private _resolutions;

    event ResultProposed(
        uint256 indexed id,
        Outcome outcome,
        address indexed proposer,
        bytes32 evidenceHash,
        string evidenceCid,
        uint64 proposedAt,
        uint64 disputeEndsAt
    );
    event DisputeFlagged(uint256 indexed id);
    event AppealDecided(
        uint256 indexed id,
        Final finalOutcome,
        bytes32 reasonHash
    );
    event ResultFinalized(
        uint256 indexed id,
        Final finalOutcome,
        uint64 finalAt
    );
    event ResultOverdue(uint256 indexed id);

    constructor(address admin, IForecastRegistryView registry_) {
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        registry = registry_;
    }

    function proposeResult(
        uint256 id,
        Outcome outcome,
        bytes32 evidenceHash,
        string calldata evidenceCid
    ) external onlyRole(ORACLE_ROLE) {
        require(outcome != Outcome.None, "outcome=None");

        ForecastView memory f = registry.get(id);
        require(block.timestamp >= f.closesAt, "before close");
        require(msg.sender != f.creator, "creator cannot propose");

        Resolution storage r = _resolutions[id];
        require(r.proposedAt == 0, "already proposed");

        uint64 nowTs = uint64(block.timestamp);
        r.proposedOutcome = outcome;
        r.proposer = msg.sender;
        r.evidenceHash = evidenceHash;
        r.evidenceCid = evidenceCid;
        r.proposedAt = nowTs;
        r.disputeEndsAt = nowTs + disputeWindow;

        emit ResultProposed(
            id,
            outcome,
            msg.sender,
            evidenceHash,
            evidenceCid,
            nowTs,
            r.disputeEndsAt
        );
    }

    function flagDispute(uint256 id) external onlyRole(RELAYER_ROLE) {
        Resolution storage r = _resolutions[id];
        require(r.proposedAt != 0, "not proposed");
        require(!r.disputed, "already disputed");
        require(block.timestamp < r.disputeEndsAt, "window ended");
        r.disputed = true;
        emit DisputeFlagged(id);
    }

    function decideAppeal(
        uint256 id,
        Final finalOutcome,
        bytes32 reasonHash
    ) external onlyRole(DEFAULT_ADMIN_ROLE) {
        Resolution storage r = _resolutions[id];
        require(r.disputed, "not disputed");
        require(finalOutcome != Final.None, "final=None");
        r.finalOutcome = finalOutcome;
        r.finalAt = uint64(block.timestamp);
        emit AppealDecided(id, finalOutcome, reasonHash);
    }

    function finalize(uint256 id) external {
        Resolution storage r = _resolutions[id];
        require(r.proposedAt != 0, "not proposed");
        require(r.finalOutcome == Final.None, "already final");
        require(block.timestamp >= r.disputeEndsAt, "window running");
        if (r.disputed) revert("await appeal");

        // enum orders are 1:1 by construction
        Final f = Final(uint8(r.proposedOutcome));
        r.finalOutcome = f;
        r.finalAt = uint64(block.timestamp);
        emit ResultFinalized(id, f, r.finalAt);
    }

    function setDisputeWindow(
        uint64 seconds_
    ) external onlyRole(DEFAULT_ADMIN_ROLE) {
        require(seconds_ >= 1 hours && seconds_ <= 14 days, "out of bounds");
        disputeWindow = seconds_;
    }

    function get(uint256 id) external view returns (ResolutionView memory) {
        Resolution memory r = _resolutions[id];
        return
            ResolutionView({
                proposedOutcome: uint8(r.proposedOutcome),
                proposer: r.proposer,
                evidenceHash: r.evidenceHash,
                evidenceCid: r.evidenceCid,
                proposedAt: r.proposedAt,
                disputeEndsAt: r.disputeEndsAt,
                disputed: r.disputed,
                finalOutcome: uint8(r.finalOutcome),
                finalAt: r.finalAt
            });
    }
}
