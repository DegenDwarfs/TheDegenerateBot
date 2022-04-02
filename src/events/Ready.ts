import { Client, Constants } from "discord.js";
import { Event } from "./Event";

export const Ready: Event = {
    name: Constants.Events.CLIENT_READY,
    once: true,
    execute: async(client: Client) => {
        if (!client.user || !client.application) {
            return;
        }

        console.log(`${client.user.username} is online.`);
    }
};