import { ButtonInteraction, Message, MessageEmbed, TextChannel } from "discord.js";
import { SuggestionsDatabaseKeys, suggestionsDB } from "../../utilities/kevy";
import { log } from "../../utilities/log";
import { Suggestion, SuggestionsButtonOptionIDs } from "./handleSuggestionModal";

export async function handleSuggestionButtonInteraction(interaction: ButtonInteraction) {
    if (!interaction.inGuild() || interaction.guild === null) return;

    const buttonID = interaction.customId;
    if (!(
        buttonID === SuggestionsButtonOptionIDs.accept || 
        buttonID === SuggestionsButtonOptionIDs.consider || 
        buttonID === SuggestionsButtonOptionIDs.decline || 
        buttonID === SuggestionsButtonOptionIDs.delete)) {
            return;
        }

    const db = suggestionsDB(interaction.guildId);
    const suggestions = await db.get(SuggestionsDatabaseKeys.suggestions) as Suggestion[];
    const suggestion = suggestions.find((s: Suggestion) => s.privateMessageID === interaction.message.id);
    if (suggestion === undefined) {
        log("Unable to find suggestions");
        return;
    }
    const publicChannelID = await db.get(SuggestionsDatabaseKeys.publicSuggestionsChannelID) as string;
    const publicChannel: TextChannel = await interaction.guild.channels.fetch(publicChannelID) as TextChannel;
    const publicMessage = await publicChannel.messages.fetch(suggestion.publicMessageID);
    const privateMessage = interaction.message as Message;

    let selection: string;
    switch (interaction.customId) {
        case SuggestionsButtonOptionIDs.accept:
            selection = "Accept";
            break;

        case SuggestionsButtonOptionIDs.consider:
            selection = "Consider";
            break;

        case SuggestionsButtonOptionIDs.decline:
            selection = "Decline";
            break;

        case SuggestionsButtonOptionIDs.delete:
            await publicMessage.delete();
            await interaction.reply({
                ephemeral: true,
                content: "Deleted the suggestion."
            });
            await privateMessage.edit({
                embeds: [
                    interaction.message.embeds[0],
                    new MessageEmbed()
                    .setTitle("Deleted")
                    .setAuthor({ name: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dynamic: true }) })
                ],
                components: []
            });
            await db.set(SuggestionsDatabaseKeys.suggestions, suggestions.splice(suggestions.indexOf(suggestion), 1));
            return;
    
        default:
            return;
    }

    await interaction.reply({
        ephemeral: true,
        content: `Post the reason you want to ${selection.toLowerCase()} the suggestion down below in the chat.\nMake sure to start your message with \`${selection}:\`.\nYou have 5 minutes.`
    });

    const filter = (message: Message): boolean => {
        return message.content.startsWith(selection + ":");
    };

    const collector = interaction.channel?.createMessageCollector({ filter, time: 1000 * 60 * 5, maxProcessed: 1 });

    collector?.on("collect", async m => {
        const reason = m.content.replace(`${selection}:`, "").trim();

        await privateMessage.edit({
            embeds: [
                interaction.message.embeds[0],
                new MessageEmbed()
                .setTitle(selection)
                .setDescription(reason)
                .setAuthor({ name: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dynamic: true }) })
            ],
            components: []
        });

        await publicMessage.edit({
            embeds: [
                publicMessage.embeds[0],
                new MessageEmbed()
                .setTitle(selection)
                .setDescription(reason)
                .setAuthor({ name: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dynamic: true }) })
            ]
        });

        await db.set(SuggestionsDatabaseKeys.suggestions, suggestions.splice(suggestions.indexOf(suggestion), 1));
    });
    
    collector?.on("end", collected => {
        console.log(`Collected ${collected.size} items`);
    });
}