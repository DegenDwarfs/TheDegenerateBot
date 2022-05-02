import { Constants } from "discord.js";
import { client } from "../utilities/client";
import { fetchTokenSupply } from "../utilities/etherscan/fetchTokenSupply";
import { log } from "../utilities/log";
import { Stats } from "../datamodel/Stats";
import { fetchStats } from "../utilities/opensea/fetchStats";
import { provider } from "../utilities/ethers";
import { ethers } from "ethers";

let currentStatus = 0;
let tokenSupply = 0;
let gas = 0;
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
            setNewStatus(`⛽ ${gas} gwei`);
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
    gas = parseInt(ethers.utils.formatUnits(await provider.getGasPrice(), "gwei"));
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

