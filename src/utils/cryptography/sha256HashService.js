import crypto from "crypto-js"
import { HashService } from "../cryptography/hashService.js"

export class Sha256HashService extends HashService {
    hash(text) {
        return crypto.SHA256(text).toString()
    }

}

