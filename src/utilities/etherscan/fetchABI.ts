import fetch from "node-fetch";
import { Action, buildEtherscanURL, EtherscanResponse, isOk, Module } from "./buildEtherscanURL";

interface ABIResponse extends EtherscanResponse {
    result: string
}

export async function fetchABI(address: string): Promise<string> {
    const url = buildEtherscanURL(Module.contract, Action.abi, address);
    const response = await fetch(url);

    if (response.status !== 200) {
        throw new Error("Unable to fetch abi.");
    }
    const jsonResponse: ABIResponse = await response.json();
    if (isOk(jsonResponse)) {
        return jsonResponse.result;
    }
    throw new Error("Unable to parse abi to json.");
}