import { jest } from '@jest/globals';
import { Block } from '../src/blockchain/block';
import { Miner } from '../src/mining/miner';

describe("Miner", () => {
    let miner, fakeHashService;

    beforeEach(() => {
        fakeHashService = {
            hash: jest.fn((input) => "hashed_" + input)
        };

        miner = new Miner(fakeHashService);
    });

    it("mineBlock should return a Block instance", () => {
        const prevBlock = Block.genesisBlock();
        const data = "test";

        const block = miner.mineBlock(prevBlock, data);

        expect(block).toBeInstanceOf(Block);
    });

    it("should set correct data", () => {
        const prevBlock = Block.genesisBlock();
        const data = "test";

        const block = miner.mineBlock(prevBlock, data);

        expect(block.data).toBe(data);
        expect(block.prevHash).toBe(prevBlock.hash);
    });
});