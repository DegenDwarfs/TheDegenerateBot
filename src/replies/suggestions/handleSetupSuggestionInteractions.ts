import { CommandInteraction, InteractionReplyOptions } from "discord.js";
import { SetupCommandNames } from "../../commands/SetupCommand";
import { SuggestionsDatabaseKeys, suggestionsDB } from "../../utilities/kevy";
import { NotInGuildReply } from "../NotInGuildReply";

async function buildStatusReply(guildID: string): Promise<InteractionReplyOptions> {
    let content = "";

    const db = suggestionsDB(guildID);
    const privateChannelID = await db.get(SuggestionsDatabaseKeys.privateSuggestionsChannelID) as string | undefined;
    const publicChannelID = await db.get(SuggestionsDatabaseKeys.publicSuggestionsChannelID) as string | undefined;
    const rateLimit = await db.get(SuggestionsDatabaseKeys.ratelimit) as number | undefined;
    const specialRole = await db.get(SuggestionsDatabaseKeys.specialUnratedRole) as string | undefined;

    let isReady = true;

    if (privateChannelID === undefined) {
        content += "❌: private channel not set.\n";
        isReady = false;
    } else {
        content += `✅: private channel set to: <#${privateChannelID}>\n`;
    }
    if (publicChannelID === undefined) {
        content += "❌: public channel not set.\n";
        isReady = false;
    } else {
        content += `✅: public channel set to: <#${publicChannelID}>\n`;
    }
    if (rateLimit === undefined) {
        content += "⭕: rate limit not set.\n";
    } else {
        content += `✅: rate limit set to: ${rateLimit}\n`;
    }
    if (specialRole === undefined) {
        content += "⭕: not-rated role not set.\n";
    } else {
        content += `✅: not-rate-limited role set to: <@&${specialRole}>\n`;
    }
    content += "\n";
    if (isReady === true) {
        content += "✅: Suggestions are ready to go.";
    } else {
        content += "❌: Suggestions are NOT ready to go.";
    }

    return {
        content: content,
        ephemeral: true
    };
}

export async function handleSetupPrivateSuggestionChannelInteraction(interaction: CommandInteraction) {
    if (!interaction.inGuild()) return await interaction.reply(NotInGuildReply);

    await suggestionsDB(interaction.guildId).set(
        SuggestionsDatabaseKeys.privateSuggestionsChannelID, 
        interaction.channelId
    );

    interaction.reply(await buildStatusReply(interaction.guildId));
}

export async function handleSetupPublicSuggestionChannelInteraction(interaction: CommandInteraction) {
    if (!interaction.inGuild()) return await interaction.reply(NotInGuildReply);

    await suggestionsDB(interaction.guildId).set(
        SuggestionsDatabaseKeys.publicSuggestionsChannelID, 
        interaction.channelId
    );

    interaction.reply(await buildStatusReply(interaction.guildId));
}

export async function handleSetupAdditionalSuggestionFeaturesInteraction(interaction: CommandInteraction) {
    if (!interaction.inGuild()) return await interaction.reply(NotInGuildReply);

    const rateLimit = interaction.options.getNumber(SetupCommandNames.rateLimit);
    if (rateLimit !== null) {
        await suggestionsDB(interaction.guildId).set(
            SuggestionsDatabaseKeys.ratelimit, 
            rateLimit
        );
    }
    const specialRole = interaction.options.getRole(SetupCommandNames.specialUnratedRole);
    if (specialRole !== null) {
        await suggestionsDB(interaction.guildId).set(
            SuggestionsDatabaseKeys.specialUnratedRole, 
            specialRole.id
        );
    }

    interaction.reply(await buildStatusReply(interaction.guildId));
}