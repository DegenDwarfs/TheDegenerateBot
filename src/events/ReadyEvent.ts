import { Client, Constants } from "discord.js";
import { log } from "../utilities/log";
import { Event } from "../datamodel/Event";
import { setGuildCommands } from "../setup/setGuildCommands";
import { setStatus } from "../setup/setStatus";

export const ReadyEvent: Event = {
    name: Constants.Events.CLIENT_READY,
    once: true,
    execute: async(client: Client) => {
        if (!client.user || !client.application) {
            return;
        }

        setStatus();

        await client.guilds.cache.forEach(async (guild) => {
            await setGuildCommands(guild);
        });

        log(`${client.user.username} is online.`);
    }
};
