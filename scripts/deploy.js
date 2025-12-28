const hre = require("hardhat");

async function main() {
    console.log("Deploying LenovoNFT contract...");

    // Serial Number: PF4EK51P
    // This script targets the Sepolia Testnet (Chain ID: 11155111)

    const LenovoNFT = await hre.ethers.getContractFactory("LenovoNFT");
    const lenovoNFT = await LenovoNFT.deploy();

    await lenovoNFT.waitForDeployment();

    const address = await lenovoNFT.getAddress();
    console.log(`LenovoNFT deployed to: ${address}`);

    console.log("Verify with:");
    console.log(`npx hardhat verify --network sepolia ${address}`);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
