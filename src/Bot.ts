import { Client } from "discord.js";
import { Events } from "./events/Events";
import { botToken } from "./utilities/dotenv";

console.log("Bot is starting...");

const client = new Client({
    intents: []
});

for (const event of Events) {
    if (event.once) {
        client.once(event.name, (...args) => event.execute(...args));
    } else {
        client.on(event.name, (...args) => event.execute(...args));
    }
}

client.login(botToken);