import fetch from "node-fetch";
import { Action, buildEtherscanURL, Module } from "./buildEtherscanURL";
import { Gas } from "./Gas";

export async function fetchGas() {
    const url = buildEtherscanURL(Module.gastracker, Action.gasoracle);
    const response = await fetch(url);
    
    if (response.status !== 200) {
        throw new Error("Unable to fetch gas.");
    }
    const { status, message, result } = await response.json();
    if (status === "1" && message === "OK") {
        const returnValue: Gas = {
            slow: result.SafeGasPrice,
            normal: result.ProposeGasPrice,
            fast: result.FastGasPrice
        };
        return returnValue;
	}
    throw new Error("Unable to parse gas to json.");
}