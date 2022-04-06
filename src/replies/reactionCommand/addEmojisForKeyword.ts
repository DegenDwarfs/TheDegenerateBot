import { CommandInteraction } from "discord.js";
import { tryToFindEmoji } from "./tryToFindEmoji";

export async function addEmojisForKeyword(interaction: CommandInteraction) {
    if (!interaction.guild) return interaction.reply({ content: "This is not an inGuild() interaction." });
	
    const keyword = interaction.options.getString("keyword");
    if (!keyword) return interaction.reply({ content: "Please provide a non-empty keyword.", ephemeral: true });

	let result = "";
	const emojiInput = interaction.options.getString("emoji");
	if (emojiInput) {
		result += await tryToFindEmoji(interaction.guild, keyword, emojiInput);
	}
	const emojiInput2 = interaction.options.getString("emoji2");
	if (emojiInput2) {
		result += await tryToFindEmoji(interaction.guild, keyword, emojiInput2);
	}
	const emojiInput3 = interaction.options.getString("emoji3");
	if (emojiInput3) {
		result += await tryToFindEmoji(interaction.guild, keyword, emojiInput3);
	}
	const emojiInput4 = interaction.options.getString("emoji4");
	if (emojiInput4) {
		result += await tryToFindEmoji(interaction.guild, keyword, emojiInput4);
	}
	const emojiInput5 = interaction.options.getString("emoji5");
	if (emojiInput5) {
		result += await tryToFindEmoji(interaction.guild, keyword, emojiInput5);
	}
	if (result === "") {
		result = "No emojis added.";
	}
	return interaction.reply({ content: result, ephemeral: true });
}