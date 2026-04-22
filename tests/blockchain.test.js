import { expect, jest } from "@jest/globals";
import { Block } from "../src/blockchain/block.js";
import { Blockchain } from "../src/blockchain/blockchain.js";

describe("Blockchain", () => {
    let blockchain, bc;
    beforeEach(() => {
        fakeHashService = {hash: jest.fn((input) => "hashed" + input)};
        blockchain= new Blockchain(fakeHashService);
        bc= new Blockchain(fakeHashService);
    });
    it ("test genesis block",()=>{
        expect(blockchain.chain[0]).toEqual(Block.genesisBlock());
    });

    it("add new block", () => {
        const data = "test";
        blockchain.addBlock(data);
        const lastBlock = blockchain.chain[blockchain.chain.length - 1];
        expect(lastBlock.data).toEqual(data);
    });
    it("valid chain", () => {
        const data= "test";
        bc.addBlock(data);
        expect(bc.validChain(bc.chain)).toBe(true);
    })

    it("inValid chain", ()=>{
        bc.chain[0].data= "bla bla bla...";
        expect(bc.validChain(bc.chain)).toBe(false);
    })
    it("valid new chain test", ()=>{
        new
        bc.chain.length, bc.replaceNewChain()
    })

})