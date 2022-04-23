import { Client, Constants } from "discord.js";
import { log } from "../utilities/log";
import { Event } from "../datamodel/Event";
import { setStatus } from "../setup/setStatus";
import { setGuildCommands } from "../setup/setGuildCommands";
import { setCollection } from "../setup/setCollection";
import { fetchLeaderboardData } from "../replies/commandReplyHandlers/setupLeaderboardReplyHandler/fetchLeaderboardData";
import { database, DatabaseKeys } from "../utilities/kevy";

export const ReadyEvent: Event = {
    name: Constants.Events.CLIENT_READY,
    once: true,
    execute: async(client: Client) => {
        if (!client.user || !client.application) {
            return;
        }

        setStatus();
        setCollection();
        setInterval(() => {
            setCollection();
        }, 12 * 60 * 60 * 1000);
        
        await client.guilds.cache.forEach(async (guild) => {
            setGuildCommands(guild);
            const contractAddress = await database(guild.id).get(DatabaseKeys.contractAddress);
            fetchLeaderboardData(contractAddress);
        });

        log(`${client.user.username} is online.`);
    }
};
