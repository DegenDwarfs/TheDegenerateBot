import { ButtonInteraction, Message } from "discord.js";

export async function noConversionWanted(interaction: ButtonInteraction) {
    const botMessage: Message | undefined = await interaction.channel?.messages.fetch(interaction.message.id);
    if (!botMessage) return;
    const userMessage: Message | undefined = await botMessage.fetchReference();
    if (userMessage) {
        if (interaction.user.id !== userMessage.author.id) return;
    }
    botMessage.delete();
}