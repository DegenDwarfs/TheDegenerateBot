import fetch from "node-fetch";
import { Gas } from "../datamodel/Gas";
import { Action, buildEtherscanURL, EtherscanResponse, isOk, Module } from "./etherscan/buildEtherscanURL";
interface EtherscanGasResponse extends EtherscanResponse {
    result: Gas
}

export async function fetchGas(): Promise<Gas> {
    const url = buildEtherscanURL(Module.gastracker, Action.gasoracle);
    const response = await fetch(url);
    if (response.status !== 200) {
        throw new Error("Unable to fetch gas.");
    }
    const jsonResponse: EtherscanGasResponse = await response.json();
    if (isOk(jsonResponse)) {
        return jsonResponse.result;
    }
    throw new Error("Unable to fetch gas.");
}