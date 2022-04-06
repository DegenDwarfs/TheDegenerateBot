import fetch from "node-fetch";
import { mintAddress } from "../dotenv";
import { Action, buildEtherscanURL, EtherscanResponse, isOk, Module } from "./buildEtherscanURL";

interface TokenSupplyResponse extends EtherscanResponse {
    result: number
}

export async function fetchTokenSupply(): Promise<number> {
    const url = buildEtherscanURL(Module.stats, Action.tokensupply, mintAddress, true);
    const response = await fetch(url);

    if (response.status !== 200) {
        throw new Error("Unable to fetch token supply.");
    }
    const jsonResponse: TokenSupplyResponse = await response.json();
    if (isOk(jsonResponse)) {
        return jsonResponse.result;
    }
    throw new Error("Unable to parse token supply to json.");
}