import fetch from "node-fetch";
import { mintAddress } from "../dotenv";
import { Action, buildEtherscanURL, Module } from "./buildEtherscanURL";

export async function fetchTokenSupply() {
    const url = buildEtherscanURL(Module.stats, Action.tokensupply, mintAddress);
    const response = await fetch(url);

    if (response.status !== 200) {
        throw new Error("Unable to fetch token supply.");
    }
    const { status, message, result } = await response.json();
    if (status === "1" && message === "OK") {
        return result;
    }
    throw new Error("Unable to parse token supply to json.");
}