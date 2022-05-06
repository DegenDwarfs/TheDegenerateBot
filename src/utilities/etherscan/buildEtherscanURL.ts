import { etherscanAPIKey } from "../dotenv";

export enum Module {
    stats = "stats",
    gastracker = "gastracker",
    account = "account",
    contract = "contract",
}

export enum Action {
    tokensupply = "tokensupply",
    gasoracle = "gasoracle",
    balance = "balance",
    abi = "getabi",
}

export enum Tag {
    latest = "latest",
}

export function buildEtherscanURL(
    module: Module,
    action: Action,
    address?: string | undefined,
    isContractAddress = false,
    tag?: Tag | undefined
): string {
    const api = "https://api.etherscan.io/api";
    let url = `${api}?module=${module}&action=${action}`;
    if (address) {
        if (isContractAddress) {
            url += `&contractaddress=${address}`;
        } else {
            url += `&address=${address}`;
        }
    }
    if (tag) {
        url += `&tag=${tag}`;
    }
    url += `&apikey=${etherscanAPIKey}`;
    return url;
}

export interface EtherscanResponse {
    status: string;
    message: string;
}

export function isOk(response: EtherscanResponse): boolean {
    return response.status === "1" && response.message === "OK";
}