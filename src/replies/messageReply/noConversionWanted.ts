import { ButtonInteraction, Message } from "discord.js";

export async function noConversionWanted(interaction: ButtonInteraction) {
    const botMessage: Message | undefined = await interaction.channel?.messages.fetch(interaction.message.id);
    if (!botMessage) return;
    const userMessage: Message | undefined = await botMessage.fetchReference();
    if (userMessage) {
        if (interaction.user.id !== userMessage.author.id) {
            interaction.reply({ content: "This is not your message to decide on.", ephemeral: true });
        }
    }
    botMessage.delete();
}