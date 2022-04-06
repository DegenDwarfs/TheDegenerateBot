import { CommandInteraction } from "discord.js";
import { database, DatabaseKeys, reactionsDB } from "../../utilities/kevy";
import { ReactionCommandOptionNames } from "../../commands/ReactionCommand";

export async function removeEmojiForKeyword(interaction: CommandInteraction) {
    if (!interaction.guild) {
        return interaction.reply({ content: "This is not an inGuild() interaction.", ephemeral: true });
        return;
    }
    const keyword = interaction.options.getString(ReactionCommandOptionNames.keyword);
    if (!keyword) return interaction.reply({ content: "Please provide a non-empty keyword.", ephemeral: true });
    const emojiInput = interaction.options.getString(ReactionCommandOptionNames.emoji);
    if (!emojiInput) return interaction.reply({ content: "Please provide a non-empty emoji.", ephemeral: true });

    const trimmedEmoji = emojiInput.replace("<:", "").replace("<", "").replace(">", "");
    const emoji = interaction.guild.client.emojis.cache.find(e => e.identifier === trimmedEmoji);

    if (emoji) {
        let emojis = await reactionsDB(interaction.guild.id).get(keyword) as string[];
        if (!emojis) {
			return interaction.reply({ content: `No emojis availabel to remove for for keyword '${keyword}'.`, ephemeral: true });
		}
        emojis = emojis.filter(e => e !== emoji.identifier);
		if (emojis.length === 0) {
			await reactionsDB(interaction.guild.id).delete(keyword);
			let keywords = await database(interaction.guild.id).get(DatabaseKeys.keywords) as string[];
			keywords = keywords.filter(e => e !== keyword);
            if (keywords.length === 0) {
                await database(interaction.guild.id).delete(DatabaseKeys.keywords);
            } else {
                await database(interaction.guild.id).set(DatabaseKeys.keywords, keywords);
            }
		}
		else {
			await reactionsDB(interaction.guild.id).set(keyword, emojis);
		}
		return interaction.reply({ content: `Emoji ${emojiInput} successfully removed for keyword '${keyword}'.`, ephemeral: true });
	}
	else {
		return interaction.reply({ content: `Unable to find emoji ${emojiInput}. Task failed.`, ephemeral: true });
	}
}