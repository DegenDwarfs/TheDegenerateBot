import { 
    CommandInteraction, 
    Constants, 
    Guild, 
    MessageActionRow, 
    Modal, 
    ModalActionRowComponent,
    Permissions, 
    TextInputComponent
 } from "discord.js";
import { SuggestionsDatabaseKeys, suggestionsDB } from "../../utilities/kevy";
import { NotInGuildReply } from "../NotInGuildReply";
import { SuggestionsNotConfigured } from "./suggestionReplies";

async function suggestionsAreSetup(guild: Guild): Promise<boolean> {
    const db = suggestionsDB(guild.id);
    const privateChannelID = await db.get(SuggestionsDatabaseKeys.privateSuggestionsChannelID) as string | undefined;
    const publicChannelID = await db.get(SuggestionsDatabaseKeys.publicSuggestionsChannelID) as string | undefined;

    if (privateChannelID === undefined || publicChannelID === undefined) {
        return false;
    }

    const privateChannel = await guild.channels.fetch(privateChannelID);
    const publicChannel = await guild.channels.fetch(publicChannelID);
    if (privateChannel === null || publicChannel === null) {
        return false;
    }
    
    if (guild.me === null) return false;
    const hasPermissionToWritePrivate = privateChannel.permissionsFor(guild.me).has(Permissions.FLAGS.SEND_MESSAGES);
    const hasPermissionToWritePublicly = publicChannel.permissionsFor(guild.me).has(Permissions.FLAGS.SEND_MESSAGES);
    if (hasPermissionToWritePrivate === true && hasPermissionToWritePublicly === true) {
        return true;
    }
    return false;
}

export enum SuggestionInteractionIDs {
    id = "suggestionsID",
    title = "suggestionTitleID",
    content = "suggestionContentID",
}

export async function handleSuggestionInteraction(interaction: CommandInteraction) {
    if (!interaction.inGuild() || interaction.guild === null) return await interaction.reply(NotInGuildReply);

    if (await suggestionsAreSetup(interaction.guild) === false) {
        return await interaction.reply(SuggestionsNotConfigured);
    }

    await interaction.showModal(
        new Modal()
        .setCustomId(SuggestionInteractionIDs.id)
        .setTitle("Make a new suggestion")
        .addComponents(
            new MessageActionRow<ModalActionRowComponent>()
            .addComponents(
                new TextInputComponent()
                .setCustomId(SuggestionInteractionIDs.title)
                .setLabel("Title")
                .setValue("")
                .setPlaceholder("The title of your suggestion.")
                .setStyle(Constants.TextInputStyles.SHORT)
                .setRequired(true)
            ),
            new MessageActionRow<ModalActionRowComponent>()
            .addComponents(
                new TextInputComponent()
                .setCustomId(SuggestionInteractionIDs.content)
                .setLabel("Suggestion")
                .setValue("")
                .setPlaceholder("Type in the idea you want to suggest here.")
                .setStyle(Constants.TextInputStyles.PARAGRAPH)
                .setRequired(true)
            )
        )
    );
}