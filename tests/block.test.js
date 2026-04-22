import { jest } from '@jest/globals';
import { Miner } from '../src/mining/miner.js';
import { Block } from '../src/blockchain/block.js';

describe("Block", () => {

  let data, prevBlock, block, miner, fakeHashService;

  beforeEach(() => {
    // Mock hash service
        fakeHashService = {hash: jest.fn((input) => "hashed_" + input)};

    data = "test";
    prevBlock = Block.genesisBlock();
    miner = new Miner(fakeHashService);
    block = miner.mineBlock(prevBlock, data);
  });

  it("data should be equal", () => {
    expect(block.data).toEqual(data);
  });

  it("prevHash equal to previous block hash", () => {
    expect(block.prevHash).toEqual(prevBlock.hash);
  });

  it("blockNumber incremented by 1", () => {
    expect(block.blockNumber).toEqual(prevBlock.blockNumber + 1);
  });

  it("hash is correctly", () => {
    const expectedHash = fakeHashService.hash(
      block.blockNumber +
      block.timestamp +
      block.prevHash +
      block.data
    );

    expect(block.hash).toEqual(expectedHash);
  });

});