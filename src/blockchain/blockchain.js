import { Miner } from "../mining/miner.js";
import { Block } from "./block.js";

export class Blockchain{
    constructor(hashService){
        this.chain= [Block.genesisBlock()];
        this.miner = new Miner(hashService);
        this.hashService = hashService;
    }

    addBlock(data) {
        const prevBlock= this.chain[this.chain.length-1];
        const block= this.miner.mineBlock(prevBlock, data);
        this.chain.push(block);
        return block;
    }

    validChain(chain){
        if (JSON.stringify(chain[0]) !== JSON.stringify(Block.genesisBlock())){
            return false;
        }
        for (let i = 1; i < chain.length; i++){
            const block = chain[i];
            const prevBlock = chain[i-1];
            const expectedHash = this.hashService.hash(
                block.blockNumber + block.timestamp + block.prevHash + block.data
            );
            if (block.prevHash !== prevBlock.hash || block.hash !== expectedHash){
                return false;
            }
        }
        return true;
    }

    replaceNewChain(newChain){
        if (newChain.length<= this.chain.length) {
            return "the current chain longer than new chain";
        }
        else if (!this.validChain(newChain)) {
            return "the new chain is not valid";
        }
        console.log("replace current chain with new valid chain");
        this.chain= newChain;
    }
}