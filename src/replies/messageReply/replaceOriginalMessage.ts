import { ButtonInteraction, Message } from "discord.js";
import { createReplyEmbed } from "./createReplyEmbed";

export async function replaceOriginalMessage(interaction: ButtonInteraction) {
    const botMessage: Message | undefined = await interaction.channel?.messages.fetch(interaction.message.id);
    if (!botMessage) return;
    const userMessage: Message | undefined = await botMessage.fetchReference();
    if (userMessage) {
        if (interaction.user.id !== userMessage.author.id) return;

        userMessage.delete();
        const embed = await createReplyEmbed(userMessage);
        botMessage.channel.send({ embeds: [embed] });
    }
    botMessage.delete();
}