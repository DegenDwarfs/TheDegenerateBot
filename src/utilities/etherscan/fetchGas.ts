import fetch from "node-fetch";
import { Action, buildEtherscanURL, EtherscanResponse, isOk, Module } from "./buildEtherscanURL";
import { Gas } from "../../datamodel/Gas";

interface ServerGas {
    SafeGasPrice: string
    ProposeGasPrice: string
    FastGasPrice: string
}

interface GasResponse extends EtherscanResponse {
    result: ServerGas
}

export async function fetchGas(): Promise<Gas> {
    const url = buildEtherscanURL(Module.gastracker, Action.gasoracle);
    const response = await fetch(url);
    
    if (response.status !== 200) {
        throw new Error("Unable to fetch gas.");
    }
    const jsonResponse: GasResponse = await response.json();
    if (isOk(jsonResponse)) {
        const result = jsonResponse.result;
        return {
            slow: result.SafeGasPrice,
            normal: result.ProposeGasPrice,
            fast: result.FastGasPrice
        };
	}
    throw new Error("Unable to parse gas to json.");
}