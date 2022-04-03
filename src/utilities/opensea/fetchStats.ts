import fetch from "node-fetch";
import { Stats } from "../../datamodel/Stats";

interface ServerStats {
    floor_price: number
}

interface StatsResponse {
    stats: ServerStats
}

export async function fetchStats(): Promise<Stats> {
    const url = "https://api.opensea.io/api/v1/collection/degendwarfs/stats";
    const response = await fetch(url);
    
    if (response.status !== 200) {
        throw new Error("Unable to fetch stats.");
    }
    const jsonResponse: StatsResponse = await response.json();
    if (jsonResponse) {
        return {
            floorPrice: jsonResponse.stats.floor_price
        };
	}
    throw new Error("Unable to parse stats to json.");
}