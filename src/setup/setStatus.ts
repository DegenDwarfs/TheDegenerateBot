import { Constants } from "discord.js";
import { Gas } from "../utilities/etherscan/Gas";
import { client } from "../utilities/client";
import { fetchGas } from "../utilities/etherscan/fetchGas";
import { fetchTokenSupply } from "../utilities/etherscan/fetchTokenSupply";
import { log } from "../utilities/log";
import { Stats } from "../utilities/opensea/Stats";
import { fetchStats } from "../utilities/opensea/fetchStats";

let currentStatus = 0;
let tokenSupply = 0;
let gas: Gas = {
    slow: "0",
    normal: "0",
    fast: "0"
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
            setNewStatus(`⚡${gas.fast} | ⚖️${gas.normal} | 🐢${gas.slow} `);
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

