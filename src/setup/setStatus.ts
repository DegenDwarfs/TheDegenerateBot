import { Constants } from "discord.js";
import { Gas } from "../datamodel/Gas";
import { client } from "../utilities/client";
import { fetchGas } from "../utilities/fetchGas";
import { fetchTokenSupply } from "../utilities/etherscan/fetchTokenSupply";
import { log } from "../utilities/log";
import { Stats } from "../datamodel/Stats";
import { fetchStats } from "../utilities/opensea/fetchStats";

let currentStatus = 0;
let tokenSupply = 0;
let gas: Gas = {
    fastest: 0,
    fast: 0,
    average: 0,
    safeLow: 0,
    fastestWait: 0,
    fastWait: 0,
    avgWait: 0,
    safeLowWait: 0,
};
let stats: Stats = {
    floorPrice: 0
};

export function setStatus() {
    setNewStatus("/help");
    setTokenSupply();
    setGas();
    setStats();

	setInterval(() => {
		currentStatus = (currentStatus + 1) % 4;
		switch (currentStatus) {
		case 0:
			setNewStatus("/help");
			break;
		case 1:
            setNewStatus(`⛽ ${(gas.average / 10).toFixed(0)} gwei | ⏲️ ${gas.avgWait.toFixed(1)} min`);
			break;
		case 2:
			setNewStatus(`👑 ${tokenSupply} Dwarfs`);
			break;
        case 3:
            setNewStatus(`Floor: ${stats.floorPrice}Ξ`);
            break;
		default:
			break;
		}
	}, 15 * 1000);

    setInterval(() => {
        setTokenSupply();
    }, 60 * 60 * 1000);

    setInterval(() => {
        setGas();
    }, 30 * 1000);

    setInterval(() => {
        setStats();
    }, 30 * 60 * 1000);
}

function setNewStatus(status: string) {
    if (!client.user) {
        log("Unable to set status, client.user is null.");
        return;
    }
    client.user.setActivity(status, { type: Constants.ActivityTypes.WATCHING });
}

async function setTokenSupply() {
    try {
        const potentialTokenSupply = await fetchTokenSupply();
        if (potentialTokenSupply) {
            tokenSupply = potentialTokenSupply;
        }
    } catch (e) {
        if (!(e instanceof Error)) { throw e; }
        log(e.message);
    }
}

async function setGas() {
    try {
        const newGas: Gas = await fetchGas();
        if (newGas) {
            gas = newGas;
        }
    }
    catch (e) {
        if (!(e instanceof Error)) { throw e; }
        log(e.message);
    }
}

async function setStats() {
    try {
        const newStats: Stats = await fetchStats();
        if (newStats) {
            stats = newStats;
        }
    }
    catch (e) {
        if (!(e instanceof Error)) { throw e; }
        log(e.message);
    }
}

