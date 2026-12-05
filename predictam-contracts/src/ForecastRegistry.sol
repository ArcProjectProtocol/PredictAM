// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";

/// @title ForecastRegistry
/// @notice Immutable anchors of moderator-approved questions.
///         Step 1: anchors only — no status, no cancel. Status lives in
///         ResolutionManager from step 2 onward (spec §4.4 option (a)).
contract ForecastRegistry is AccessControl, Pausable {
    bytes32 public constant RELAYER_ROLE = keccak256("RELAYER_ROLE");
    bytes32 public constant PAUSER_ROLE  = keccak256("PAUSER_ROLE");

    struct Forecast {
        bytes32 contentHash;   // keccak256 of canonical JSON
        string  contentCid;    // IPFS CID of canonical JSON
        address creator;       // creator wallet
        uint64  closesAt;      // unix seconds
        uint64  resolveBy;     // unix seconds, > closesAt
        uint64  openedAt;      // block.timestamp at anchor
    }

    uint256 public nextId = 1;
    mapping(uint256 => Forecast) private _forecasts;
    mapping(bytes32 => uint256) private _idByHash;

    event ForecastAnchored(
        uint256 indexed id,
        bytes32 indexed contentHash,
        address indexed creator,
        string contentCid,
        uint64 closesAt,
        uint64 resolveBy,
        uint64 openedAt
    );

    constructor(address admin) {
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
    }

    /// @notice Anchor an approved question. Immutable after this call.
    function anchor(
        bytes32 contentHash,
        string calldata contentCid,
        address creator,
        uint64 closesAt,
        uint64 resolveBy
    ) external onlyRole(RELAYER_ROLE) whenNotPaused returns (uint256 id) {
        require(contentHash != bytes32(0), "hash=0");
        require(_idByHash[contentHash] == 0, "hash used");
        require(creator != address(0), "creator=0");
        require(closesAt > block.timestamp, "closesAt<=now");
        require(resolveBy > closesAt, "resolveBy<=closesAt");

        id = nextId++;
        uint64 openedAt = uint64(block.timestamp);
        _forecasts[id] = Forecast(contentHash, contentCid, creator, closesAt, resolveBy, openedAt);
        _idByHash[contentHash] = id;

        emit ForecastAnchored(id, contentHash, creator, contentCid, closesAt, resolveBy, openedAt);
    }

    function get(uint256 id) external view returns (Forecast memory) {
        Forecast memory f = _forecasts[id];
        require(f.contentHash != bytes32(0), "unknown id");
        return f;
    }

    function idByHash(bytes32 contentHash) external view returns (uint256) {
        return _idByHash[contentHash];
    }

    function pause()   external onlyRole(PAUSER_ROLE)         { _pause(); }
    function unpause() external onlyRole(DEFAULT_ADMIN_ROLE)  { _unpause(); }
}