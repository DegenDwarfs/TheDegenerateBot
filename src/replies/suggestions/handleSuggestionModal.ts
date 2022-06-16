import { Constants, MessageActionRow, MessageButton, MessageEmbed, ModalSubmitInteraction, TextChannel } from "discord.js";
import { suggestionsDB, SuggestionsDatabaseKeys } from "../../utilities/kevy";
import { NotInGuildReply } from "../NotInGuildReply";
import { SuggestionInteractionIDs } from "./handleSuggestionInteraction";
import { NoSuggestionContentProvided, SuggestionsWronglyConfigured } from "./suggestionReplies";

export enum SuggestionsButtonOptionIDs {
    accept = "acceptSuggestions",
    consider = "considerSuggestions",
    decline = "declineSuggestions",
    delete = "deleteSuggestions",
}

export interface Suggestion {
    publicMessageID: string
    privateMessageID: string
}

export async function handleSuggestionModal(interaction: ModalSubmitInteraction) {
    if (!interaction.inGuild() || interaction.guild === null) return await interaction.reply(NotInGuildReply);

    const title = interaction.fields.getTextInputValue(SuggestionInteractionIDs.title).trim();
    const content = interaction.fields.getTextInputValue(SuggestionInteractionIDs.content).trim();

    if (title.length === 0 || content.length === 0) return await interaction.reply(NoSuggestionContentProvided);

    const db = suggestionsDB(interaction.guildId);
    const privateChannelID = await db.get(SuggestionsDatabaseKeys.privateSuggestionsChannelID) as string;
    const publicChannelID = await db.get(SuggestionsDatabaseKeys.publicSuggestionsChannelID) as string;

    const privateChannel: TextChannel = await interaction.guild.channels.fetch(privateChannelID) as TextChannel;
    const publicChannel: TextChannel = await interaction.guild.channels.fetch(publicChannelID) as TextChannel;
    if (privateChannel === null || publicChannel === null) {
        return await interaction.reply(SuggestionsWronglyConfigured);
    }

    await interaction.reply({ ephemeral: true, content: "Suggestion received" });

    const privateMessage = await privateChannel.send({
        embeds: [
            new MessageEmbed()
            .setTitle(title)
            .setDescription(content)
            .setAuthor({ name: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dynamic: true }) })
        ],
        components: [
            new MessageActionRow()
            .addComponents(
                new MessageButton()
                .setCustomId(SuggestionsButtonOptionIDs.accept)
                .setLabel("Accept")
                .setStyle(Constants.MessageButtonStyles.SUCCESS),
                new MessageButton()
                .setCustomId(SuggestionsButtonOptionIDs.consider)
                .setLabel("Consider")
                .setStyle(Constants.MessageButtonStyles.SECONDARY),
                new MessageButton()
                .setCustomId(SuggestionsButtonOptionIDs.decline)
                .setLabel("Decline")
                .setStyle(Constants.MessageButtonStyles.PRIMARY),
                new MessageButton()
                .setCustomId(SuggestionsButtonOptionIDs.delete)
                .setLabel("Delete")
                .setStyle(Constants.MessageButtonStyles.DANGER),
            )
        ]
    });

    const publicMessage = await publicChannel.send({
        embeds: [
            new MessageEmbed()
            .setTitle(title)
            .setDescription(content)
        ]
    });

    await publicMessage.react("🔼");
    await publicMessage.react("🔽");

    const suggestion: Suggestion = {
        publicMessageID: publicMessage.id,
        privateMessageID: privateMessage.id
    };

    let suggestions = await db.get(SuggestionsDatabaseKeys.suggestions) as Suggestion[] | undefined;
    if (suggestions === undefined) {
        suggestions = [suggestion];
    } else {
        suggestions.push(suggestion);
    }
    await db.set(SuggestionsDatabaseKeys.suggestions, suggestions);
}