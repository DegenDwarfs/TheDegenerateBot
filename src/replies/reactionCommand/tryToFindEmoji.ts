import { Guild } from "discord.js";
import { database, DatabaseKeys, reactionsDB } from "../../utilities/kevy";

export async function tryToFindEmoji(guild: Guild, keyword: string, emojiInput: string): Promise<string> {
    const trimmedEmoji = emojiInput.replace("<:", "").replace("<", "").replace(">", "");
    const emoji =  guild.client.emojis.cache.find(e => e.identifier === trimmedEmoji);
    if (emoji) {
        let emojis = await reactionsDB(guild.id).get(keyword) as string[];
        if (emojis) {
            emojis.push(emoji.identifier);
        } else {
            emojis = [emoji.identifier];
        }
        await reactionsDB(guild.id).set(keyword, emojis);
        let keywords = await database(guild.id).get(DatabaseKeys.keywords) as string[];
        if (!keywords) keywords = [];
        if (!keywords.includes(keyword)) {
            keywords.push(keyword);
            await database(guild.id).set("keywords", keywords);
        }
		return `Emoji ${emojiInput} successfully added for keyword '${keyword}'.\n`;
	}
	else {
		return `Unable to find emoji ${emojiInput}, therefore unable to add it.\n`;
	}
}