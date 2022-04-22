import { Client, Constants } from "discord.js";
import { log } from "../utilities/log";
import { Event } from "../datamodel/Event";
import { setStatus } from "../setup/setStatus";
import { setGuildCommands } from "../setup/setGuildCommands";
import { setCollection } from "../setup/setCollection";
import { fetchLeaderboardData } from "../replies/setupCommand/fetchLeaderboardData";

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
        
        client.guilds.cache.forEach((guild) => {
            setGuildCommands(guild);
            fetchLeaderboardData(guild.id);
        });

        log(`${client.user.username} is online.`);
    }
};
