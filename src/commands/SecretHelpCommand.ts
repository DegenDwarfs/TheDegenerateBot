import { CommandInteraction, Guild, GuildMember } from "discord.js";
import { degenDwarfDiscordGuildID } from "../utilities/dotenv";
import { Command } from "../datamodel/Command";
import { SecretMainPage } from "../replies/secretHelpCommand/SecretMainPage";
import { getAdminPermissions } from "../setup/getAdminPermissions";

export const SecretHelpCommand: Command = {
    name: "secrethelp",
    description: "Returns helpful information around the commands and additional bot features.",
    defaultPermission: false,
    permissions: async (guild: Guild) => { return await getAdminPermissions(guild); },
    execute: async (interaction: CommandInteraction) => {
        const isAdmin = (interaction.member as GuildMember).permissions.has("ADMINISTRATOR") as boolean;
        const isInDwarfGuild = interaction.guildId === degenDwarfDiscordGuildID;
        return interaction.reply({ 
            embeds: SecretMainPage.embed(isAdmin, isInDwarfGuild), 
            components: SecretMainPage.buttonRows(isAdmin, isInDwarfGuild), 
            ephemeral: true 
        });
    }
};