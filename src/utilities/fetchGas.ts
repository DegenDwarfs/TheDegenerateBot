import fetch from "node-fetch";
import { Gas } from "../datamodel/Gas";

export async function fetchGas(): Promise<Gas> {
    const url = "https://ethgasstation.info/api/ethgasAPI.json";
    const response = await fetch(url);
    
    if (response.status !== 200) {
        throw new Error("Unable to fetch gas.");
    }
    const jsonResponse: Gas = await response.json();
    if (jsonResponse) {
        return jsonResponse;
    }
    throw new Error("Unable to parse gas to json.");
}