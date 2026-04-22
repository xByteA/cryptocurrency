import { Block } from "./blockchain/block.js";
import { Blockchain } from "./blockchain/blockchain.js";
import { Miner } from "./mining/miner.js";
import { Sha256HashService } from "./utils/cryptography/sha256HashService.js";



const genesis =  Block.genesisBlock();
const hashService = new Sha256HashService();
const miner = new Miner(hashService);
const addBlock = miner.mineBlock(genesis, "data test")
console.log(genesis);
console.log(addBlock.display());


const bc = new Blockchain(hashService);
const blockchain = new Blockchain(hashService);
console.log(bc.addBlock("seif"));

console.log("Stored hash:", bc.chain[1].hash);
console.log(blockchain.validChain(bc.chain)); 
console.log("chain: ",blockchain.chain);
console.log("chain bc: ",bc.chain);

console.log("--------------------------------------------------------------------------");

console.log("Stored:", bc.chain[1].hash);
