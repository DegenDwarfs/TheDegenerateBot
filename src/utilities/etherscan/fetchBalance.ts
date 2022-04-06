import fetch from "node-fetch";
import { Action, buildEtherscanURL, EtherscanResponse, isOk, Module, Tag } from "./buildEtherscanURL";

interface BalanceResponse extends EtherscanResponse {
    result: string
}

export enum Address {
    mintContract = "0x9091C144218D3Ab99C716833404B74A87aea4c74",
    multiSig = "0x4b0Ca72c5D8cba2805b9cD712be062b40dA24C38"
}

export async function fetchBalance(address: Address): Promise<string> {
    const url = buildEtherscanURL(Module.account, Action.balance, address, false, Tag.latest);
    const response = await fetch(url);
    
    if (response.status !== 200) {
        throw new Error("Unable to fetch balance.");
    }
    const jsonResponse: BalanceResponse = await response.json();
    if (isOk(jsonResponse)) {
        return `${parseFloat(jsonResponse.result) / 1000000000000000000}`;
	}
    throw new Error("Unable to parse balance to json.");
}