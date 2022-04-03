import { Events } from "./Events";
import { client } from "./utilities/client";
import { botTokenID } from "./utilities/dotenv";
import { log } from "./utilities/log";

console.log("Bot is starting...");

for (const event of Events) {
    if (event.once) {
        client.once(event.name, (...args) => event.execute(...args));
    } else {
        client.on(event.name, (...args) => event.execute(...args));
    }
}

process.on("uncaughtException", error => {
    log(`Uncaught Exception: ${error}`);
    setInterval(() => {
		process.exit(1);
	}, 5 * 1000);
});

process.on("unhandledRejection", error => {
    log(`Unhandled Rejection: ${error}`);
    setInterval(() => {
		process.exit(1);
	}, 5 * 1000);
});

client.login(botTokenID);