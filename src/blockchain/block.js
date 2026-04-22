export class Block {
    constructor(blockNumber,timestamp, prevHash, hash, data){
        this.blockNumber= blockNumber
        this.timestamp= timestamp
        this.prevHash=prevHash
        this.hash= hash
        this.data= data
    }

    display (){
        return `Block #${this.blockNumber} |
        timestamp: ${this.timestamp} |
        prevHash: ${this.prevHash} |
        hash: ${this.hash} | 
        data: ${JSON.stringify(this.data)}`

    }

    static genesisBlock(){
        return new this(0,"zero Hour", "0", "0".repeat(64),[])
    }
}

