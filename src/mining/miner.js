export class Miner {
    constructor(hashService) {
        this.hashService = hashService
    }
    mineBlock(prevBlock, data) {
        const blockNumber = prevBlock.blockNumber + 1;
        const timestamp = Date.now();
        const prevHash = prevBlock.hash
        const hash = this.hashService.hash(blockNumber + timestamp + prevHash + data)
        return new prevBlock.constructor(blockNumber, timestamp, prevHash, hash, data)
    } 
}

