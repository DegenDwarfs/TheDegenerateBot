import fetch from "node-fetch";
import { Stats } from "./Stats";

export async function fetchStats() {
    const url = "https://api.opensea.io/api/v1/collection/degendwarfs/stats";
    const response = await fetch(url);
    
    if (response.status !== 200) {
        throw new Error("Unable to fetch stats.");
    }
    const { stats } = await response.json();
    if (stats) {
        const returnValue: Stats = {
            floorPrice: stats.floor_price
        };
        return returnValue;
	}
    throw new Error("Unable to parse stats to json.");
}