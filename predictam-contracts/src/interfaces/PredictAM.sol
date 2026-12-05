// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @notice Canonical struct returned by ForecastRegistry.get(uint256).
///         Single source of truth for all consumers.
struct ForecastView {
    bytes32 contentHash;
    string  contentCid;
    address creator;
    uint64  closesAt;
    uint64  resolveBy;
    uint64  openedAt;
}

/// @notice Canonical struct returned by ResolutionManager.get(uint256).
struct ResolutionView {
    uint8   proposedOutcome;   // 0=None,1=Yes,2=No,3=Invalid
    address proposer;
    bytes32 evidenceHash;
    string  evidenceCid;
    uint64  proposedAt;
    uint64  disputeEndsAt;
    bool    disputed;
    uint8   finalOutcome;      // 0=None,1=Yes,2=No,3=Invalid
    uint64  finalAt;
}

interface IForecastRegistryView {
    function get(uint256 id) external view returns (ForecastView memory);
}

interface IResolutionManagerView {
    function get(uint256 id) external view returns (ResolutionView memory);
}