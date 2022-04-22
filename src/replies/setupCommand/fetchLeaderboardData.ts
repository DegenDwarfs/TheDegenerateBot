import { database, DatabaseKeys } from "../../utilities/kevy";
import { provider } from "../../utilities/ethers";
import { LeaderboardEntry } from "src/datamodel/LeaderboardEntry";
import { Log } from "@ethersproject/abstract-provider";
import { BigNumber } from "ethers";
import { log as logToConsole } from "../../utilities/log";

function processTransferLog(leaderboard: LeaderboardEntry[], entry: Log) {
    const from = BigNumber.from(entry.topics[1]).toHexString();
    const to = BigNumber.from(entry.topics[2]).toHexString();
    const tokenId = BigNumber.from(entry.topics[3]).toNumber();
    
    const sender = leaderboard.find(
        (entry) => entry.address === from
    );
    if (sender !== undefined) {
        const index = sender.tokens.indexOf(tokenId);
        if (index > -1) {
            sender.tokens.splice(index, 1);
        }
    }
    const receiver = leaderboard.find(
        (entry) => entry.address === to
    );
    if (receiver === undefined) {
        leaderboard.push({ address: to, tokens: [tokenId] });
    } else {
        const index = receiver.tokens.indexOf(tokenId);
        if (index === -1) receiver.tokens.push(tokenId);
    }
}

function processTransferLogs(leaderboard: LeaderboardEntry[], log: Log[]) {
    log.forEach(entry => {
        processTransferLog(leaderboard, entry);
    });

    return leaderboard;
}

export async function fetchLeaderboardData(guildID: string) {
    if (!(await database(guildID).get(DatabaseKeys.leaderboardIsConfigured) as boolean)) return;

    await database(guildID).set(DatabaseKeys.leaderboardIsNotReady, true);
    const contractAddress = await database(guildID).get(DatabaseKeys.contractAddress) as string;
    const topicId = await database(guildID).get(DatabaseKeys.topicId) as string;
    let currentBlock = await database(guildID).get(DatabaseKeys.blockNumber) as number;
    const mostRecentBlock = await provider.getBlockNumber();
    let leaderboard = await database(guildID).get(DatabaseKeys.leaderboard) as LeaderboardEntry[];
    if (leaderboard === undefined) leaderboard = [];

    do {
        try {
            const tokenTransfers: Log[] = await provider.getLogs({
                address: contractAddress,
                fromBlock: currentBlock,
                toBlock: currentBlock + 1000,
                topics: [
                    topicId
                ]
            });
            currentBlock += 1000;
            leaderboard = processTransferLogs(leaderboard, tokenTransfers);
        } catch {
            const tokenTransfers = await provider.getLogs({
                address: contractAddress,
                fromBlock: currentBlock,
                toBlock: currentBlock + 100,
                topics: [
                    topicId
                ]
            });
            currentBlock += 100;
            leaderboard = processTransferLogs(leaderboard, tokenTransfers);
        }
    } while (currentBlock < mostRecentBlock);

    await database(guildID).set(DatabaseKeys.leaderboard, leaderboard);
    await database(guildID).set(DatabaseKeys.blockNumber, mostRecentBlock);
    await database(guildID).set(DatabaseKeys.leaderboardIsNotReady, false);

    provider.on(
        {
            address: contractAddress,
            topics: [
                topicId
            ]
        },
        onTransfer
    );
}

async function onTransfer(log: Log) {
    logToConsole(`@Teufel: Transaction event triggered for address: ${log.address}`); // Will remove this later on, but need to know if its actually working
    const guildID = await database(log.address).get(log.address);
    const leaderboard = await database(guildID).get(DatabaseKeys.leaderboard) as LeaderboardEntry[];
    processTransferLog(leaderboard, log);
    await database(guildID).set(DatabaseKeys.leaderboard, leaderboard);
    const currentBlockNumber = provider.getBlockNumber();
    await database(guildID).set(DatabaseKeys.blockNumber, currentBlockNumber);
}