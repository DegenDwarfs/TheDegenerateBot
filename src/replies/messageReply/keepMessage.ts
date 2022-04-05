import { ButtonInteraction, Message } from "discord.js";
import { createReplyEmbed } from "./createReplyEmbed";

export async function keepMessage(interaction: ButtonInteraction) {
    const botMessage: Message | undefined = await interaction.channel?.messages.fetch(interaction.message.id);
    if (!botMessage) return;
    const userMessage: Message | undefined = await botMessage.fetchReference();
    if (userMessage) {
        if (interaction.user.id !== userMessage.author.id) {
            interaction.reply({ content: "This is not your message to decide on.", ephemeral: true });
        } else {
            const embed = await createReplyEmbed(userMessage);
            userMessage.reply({ embeds: [embed] });
        }
    }
    botMessage.delete();
}