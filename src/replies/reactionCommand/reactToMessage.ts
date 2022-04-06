import { Message } from "discord.js";
import { database, DatabaseKeys, reactionsDB } from "../../utilities/kevy";

export async function reactToMessage(message: Message) {
    if (!message.inGuild()) return;
    const keywords = await database(message.guildId).get(DatabaseKeys.keywords) as string[];
    if (!keywords) return;

    keywords.forEach(async keyword => {
        if (message.content.includes(keyword)) {
            const emojis = await reactionsDB(message.guildId).get(keyword) as string[];
            emojis.forEach(emojiIdentifier => {
                const guildEmoji = message.guild.emojis.cache.find(emoji => emoji.identifier === emojiIdentifier);
                if (guildEmoji) message.react(guildEmoji);
            });
        }
    });
}