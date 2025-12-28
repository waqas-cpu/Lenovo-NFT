# MISSION PRD: Lenovo V14 G3 Digital Passport (Sepolia Deployment)

## 1. Context & Objectives
**Project Name:** LaptopIdentity-NFT
**Objective:** Deploy a professional-grade ERC-721 Smart Contract on the Ethereum Sepolia Testnet to represent a physical Lenovo laptop.
**Unique Identifier:** Serial Number PF4EK51P
**Library Requirements:** OpenZeppelin 5.x (latest)

## 2. Technical Specifications

### 2.1 The Asset (Metadata)
The agent must generate a metadata.json file for IPFS with the following attributes:
- **Name:** Lenovo V14 G3 Digital Passport
- **Serial Number:** PF4EK51P
- **Model:** 82TS (V14 G3 IAP)
- **Processor:** 12th Gen Intel Core i5-1235U
- **RAM:** 8.00 GB
- **OS:** Windows 11 Enterprise
- **Image:** `ipfs://[PLACEHOLDER]` (Agent should leave a variable for the CID)

### 2.2 Smart Contract (Solidity)
- **Standard:** ERC721URIStorage (to allow linking the JSON metadata).
- **Security:** Use Ownable so only the deployer can mint.
- **Solidity Version:** ^0.8.24
- **Features:** A `mintLaptop` function that takes a recipient address and an IPFS URI.

## 3. Mission Tasks for Antigravity Agent
1. **Initialize Environment:** Setup a Hardhat environment with OpenZeppelin.
2. **Contract Creation:** Write `LenovoNFT.sol` based on the specs.
3. **Deployment Script:** Create a `deploy.js` script configured for the Sepolia Testnet.
4. **Security Config:** Generate a `.env.example` including placeholders for `SEPOLIA_RPC_URL`, `PRIVATE_KEY`, and `ETHERSCAN_API_KEY`.
5. **Verification:** Prepare the command for `npx hardhat verify` to ensure the contract is public on Etherscan.

## 4. Acceptance Criteria
- [ ] Contract compiles without warnings in Antigravity IDE.
- [ ] Deployment script correctly targets the Sepolia Chain ID (11155111).
- [ ] The serial number PF4EK51P is hardcoded in the deployment comments or metadata generation script.
