import { TextChannel } from "discord.js";
import { client } from "./client";

export async function log(message: string) {
    try {
        const channel = client.channels.cache.find(channel => channel.id === "965651471200841798") as TextChannel;
        channel.send(message);
    } catch {
        console.log(`Unable to send message to user. \nMessage was ${message}`);
    }
    console.log(message);
}