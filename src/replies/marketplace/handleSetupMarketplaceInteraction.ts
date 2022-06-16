import { CommandInteraction } from "discord.js";
import { database, DatabaseKeys } from "../../utilities/kevy";
import { NotInGuildReply } from "../NotInGuildReply";
import { setupMarketplaceEventListener } from "./setupMarketplaceEventListener";

export async function handleSetupMarketplaceInteraction(interaction: CommandInteraction) {
    if (!interaction.inGuild() || interaction.channel === null) return interaction.reply(NotInGuildReply);

    await database(interaction.guildId).set(DatabaseKeys.marketplaceChannel, interaction.channel);

    await setupMarketplaceEventListener(interaction.channel);

    await interaction.reply({
        ephemeral: true,
        content: "Marketplace channel set."
    });
}