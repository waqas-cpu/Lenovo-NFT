const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("LenovoNFT", function () {
    it("Should deploy and mint a laptop NFT", async function () {
        const [owner, otherAccount] = await ethers.getSigners();

        const LenovoNFT = await ethers.getContractFactory("LenovoNFT");
        const lenovoNFT = await LenovoNFT.deploy();

        const recipient = otherAccount.address;
        const tokenURI = "ipfs://QmPlaceholder";

        await lenovoNFT.mintLaptop(recipient, tokenURI);

        expect(await lenovoNFT.ownerOf(0)).to.equal(recipient);
        expect(await lenovoNFT.tokenURI(0)).to.equal(tokenURI);
    });
});
