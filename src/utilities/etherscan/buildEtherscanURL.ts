import { etherscanAPIKey } from "../dotenv";

export enum Module {
    stats = "stats",
    gastracker = "gastracker"
}

export enum Action {
    tokensupply = "tokensupply",
    gasoracle = "gasoracle"
}

export function buildEtherscanURL(module: Module, action: Action, address?: string | undefined) {
    const api = "https://api.etherscan.io/api";
    if (address !== undefined) {
        return `${api}?module=${module}&action=${action}&contractaddress=${address}&apikey=${etherscanAPIKey}`;
    } else {
        return `${api}?module=${module}&action=${action}&apikey=${etherscanAPIKey}`;
    }
}