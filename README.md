# Foresight (PredictAM Protocol)

> **Create the question. Make your forecast. Build your reputation.**

A creator-driven forecasting ecosystem on **Arc** — where anyone can ask a verifiable question about a real-world future event, invite a community to predict its outcome, and have that outcome resolved transparently, with the resolution anchored onchain.

**Status:** Pre-development · PRD v0.1 (Draft for Engineering & Legal Review) · September 17, 2026

---

## What It Is

**Foresight** is a decentralized, creator-powered forecasting platform.

Creators publish forecasting questions with objective resolution criteria; communities submit structured predictions; outcomes are resolved against documented sources and hash-anchored on the **Arc blockchain**.

It is explicitly **not a betting or wagering product**.

The core loop is reputational and social:

* **Creators** build a track record for asking good questions and resolving them fairly.
* **Forecasters** build a track record for predicting accurately.
* **$PAM**, a non-redeemable, non-transferable in-app points system, quantifies and rewards participation. It is **not a financial instrument**.

---

## Who It's For

| Persona                             | Goal                                                                     |
| ----------------------------------- | ------------------------------------------------------------------------ |
| **Individual Forecaster**           | Test judgment on real events and get recognized for being right          |
| **Content Creator**                 | Turn audience engagement into a measurable, monetizable reputation asset |
| **Analyst / Researcher**            | Build a public, falsifiable track record of macro/market calls           |
| **Community / DAO**                 | Use forecasting as a governance and engagement tool                      |
| **Media Organization**              | Run reader forecasting tied to editorial content                         |
| **Brand**                           | Run forecasting campaigns without triggering gambling regulation         |
| **Event Organizer**                 | Drive pre-event engagement                                               |
| **Developer / Integrator**          | Build on Foresight's public data via API/subgraph                        |
| **Administrator / Oracle Operator** | Keep resolution fair, fast, and defensible                               |

---

## Core Design Priorities

### Transparency

Every question, forecast timestamp, and resolution should be independently verifiable.

### Creator Ownership

Creators control the framing, resolution criteria, and brand of their forecasts.

### Community Participation

Forecasting is public, social, and evidence-driven.

### Verifiable Outcomes

Resolution criteria are locked before forecasting closes.

### Accurate Forecasting

The system rewards calibration and correctness rather than activity volume.

### Onchain Auditability

The resolution record serves as the source of truth and is hash-anchored onchain.

### Simple Web3 UX

A first-time user should never need to understand what a gas fee is.

### Responsible Participation

The UX, tokenomics, and legal structure are designed to avoid becoming a gambling product.

---

## Why Arc

**Arc**, Circle's EVM-compatible Layer-1, makes an onchain forecasting ledger viable at consumer-usable cost and speed.

Key characteristics include:

* **USDC-denominated gas** — targeting roughly one-cent-scale fees without requiring a volatile gas token.
* **Sub-second deterministic finality** — consensus is separated from execution.
* **EVM compatibility** — Solidity, Hardhat, Foundry, viem/wagmi, and standard JSON-RPC tooling.
* **Circle stack integration** — CCTP, Gateway, Circle Wallets, and Circle Contracts.
* **Ecosystem partners** — Chainlink, Alchemy, Thirdweb, Blockdaemon, QuickNode, Tenderly.

> **Note:** Arc mainnet launched on September 16, 2026 — one day before this PRD was written. All Arc-specific claims must be re-verified against the live mainnet documentation before each development sprint.

---

# Architecture at a Glance

## Onchain — Arc

The following data and state are anchored or maintained onchain:

* Forecast core metadata (hash-anchored)
* Participation records (Merkle-root batched)
* Resolution outcome and evidence bundle
* Reputation score checkpoints
* `$PAM` balances, earning, and spending

  * Fully onchain
  * Non-transferability must be contract-enforced

## Offchain

The following data is maintained offchain:

* Full forecast records
* Participation details
* Evidence documents via IPFS/Arweave
* Comments
* Follows
* Social graph
* Reputation computation
* Read-optimized PostgreSQL database
* GraphQL API

Reputation calculations are checkpointed onchain.

---

## Smart Contracts

The protocol is designed around modular, upgradeable contracts.

### Core Contracts

* `ForecastFactory`
* `ForecastRegistry`
* `ForecastParticipation`
* `ResolutionManager`
* `ReputationRegistry`
* `PAMutility`
* `CreatorRegistry`

### Phase 2 Contracts

* `GovernanceManager`
* `TreasuryManager`

> Contracts are planned to use **OpenZeppelin AccessControl + UUPS proxies**, with the exception of `PAMutility`, which is intentionally designed as a non-ERC-20 points system.

---

# Tech Stack

| Layer               | Stack                                                                                            |
| ------------------- | ------------------------------------------------------------------------------------------------ |
| **Frontend**        | Next.js (App Router), React, TypeScript, Tailwind CSS, viem, wagmi, Circle Wallets SDK           |
| **Backend**         | GraphQL, REST fallback, PostgreSQL, Redis, custom indexer, OpenSearch, queue-based notifications |
| **Smart Contracts** | Solidity on Arc, OpenZeppelin AccessControl, UUPS proxies                                        |
| **Storage**         | IPFS (Pinata/Web3.Storage) or Arweave for evidence; PostgreSQL for the read model                |

---

# MVP Scope — Phase 1

The first development phase includes:

* Wallet and onboarding

  * Circle embedded wallets
  * Social login
* User and creator profiles

  * Basic tier
  * Verified tier
* Forecast creation

  * Core forecast fields
  * `SelfAttest` resolution
  * `AdminOracle` resolution
* Forecast participation
* Resolution

  * Dispute window
  * Admin appeal
* Reputation engine

  * Brier-score-based
  * Binary outcomes
* Discovery feed
* Notifications
* Basic `$PAM` utility

  * Earn
  * Spend
  * Non-transferable
* Arc integration

  * Hash-anchored records
  * Gas-sponsored transactions through a relayer

---

# Phase 2

Phase 2 expands the protocol with:

* Advanced creator analytics
* Governance
* Oracle redundancy
* Community features
* Non-wagering creator monetization
* Cross-chain expansion
* Institutional creator tier

---

# Phase 3

Phase 3 focuses on ecosystem expansion:

* Enterprise and community APIs
* Probabilistic forecasting
* AI-assisted forecast creation
* Developer SDK
* Embedded widgets
* Third-party integrations

---

# Explicit Non-Goals

Foresight explicitly excludes the following:

### No Betting or Wagering

* No betting or wagering mechanics
* No odds
* No payout multipliers
* No stake mechanics

### No $PAM Redemption

There is no redemption path from `$PAM` to fiat or cryptocurrency.

The system must not provide:

* Sell functionality
* Redeem functionality
* Withdraw functionality
* Swap functionality

### No $PAM Transferability

`$PAM` cannot be transferred between user wallets.

This restriction must be **enforced at the smart-contract level**.

### No Outcome-Based Cash Payouts

There must be no cash or cash-equivalent payout conditioned on forecast outcomes.

### No Purchased Reputation

Accuracy scores cannot be purchased.

### No Popularity/Accuracy Conflation

Popularity and forecasting accuracy must remain separate.

The platform should maintain separate leaderboard rails for:

* Popularity / engagement
* Forecasting accuracy

---

# Project Status & Legal Caveats

This is a **pre-development PRD**.

Several areas are explicitly flagged for legal, compliance, or further technical validation:

1. **$PAM issuance**

   * Issuance to real users must not proceed before jurisdiction-specific legal sign-off.
   * See Section 19 of the PRD.

2. **Prohibited/restricted categories**

   * The category list in Section 14.1 requires legal review before being finalized.

3. **Arc confirmation depth**

   * The confirmation-depth threshold requires empirical validation on Arc mainnet.
   * See Section 9.5.

4. **Product name**

   * "Foresight" is currently a placeholder name pending trademark clearance.

> **Important:** None of these open items should be treated as resolved simply because a proposed design exists in the PRD.

---

# Repository Structure

The recommended repository structure is a monorepo:

```text
/
├── contracts/     # Solidity smart contracts on Arc
├── backend/       # API, indexer, notification, computation services
├── frontend/      # Next.js application
├── indexer/       # Arc event listener service
└── infra/         # Deployment, CI/CD, environment configuration
```

---

# Document Map

| Section   | Contents                                         |
| --------- | ------------------------------------------------ |
| **0–3**   | Executive summary, problem, vision, objectives   |
| **4–5**   | Personas, user stories                           |
| **6**     | Core product modules and functional requirements |
| **7**     | `$PAM` utility and reputation system             |
| **8**     | Reputation engine and Brier-score formula        |
| **9**     | Arc blockchain architecture                      |
| **10**    | Smart contract architecture                      |
| **11–12** | Frontend stack and Web2-simple UX                |
| **13–14** | Creator economics, moderation, and safety        |
| **15–16** | Oracle/resolution and backend architecture       |
| **17–18** | API specification and security                   |
| **19**    | Compliance and legal considerations              |
| **20–21** | Analytics, KPIs, and governance (Phase 2)        |
| **22–23** | MVP roadmap and acceptance criteria              |
| **24–25** | Risks, mitigations, and open questions           |
| **26**    | Developer handoff checklist                      |

---

# Full Specification

For the complete technical specification, see:

**`Foresight_PRD.docx.pdf`**

The full PRD contains detailed specifications for:

* Product modules
* Smart contract interfaces
* API endpoints
* Database schemas
* Architecture
* Resolution mechanisms
* Reputation calculations
* Security requirements
* Compliance considerations
* Open questions

---

# Disclaimer

This README is a **project overview only**.

It is **not legal advice**, and no design choice described here should be treated as compliance-approved without jurisdiction-specific legal counsel.

---
