import { CommandInteraction, GuildMember } from "discord.js";
import { degenDwarfDiscordGuildID } from "../utilities/dotenv";
import { Command } from "../datamodel/Command";
import { MainPage } from "../replies/helpCommand/helpPages/MainPage";

export const HelpCommand: Command = {
    name: "help",
    description: "Returns helpful information around the commands and additional bot features.",
    defaultPermission: true,
    permissions: async () => { return []; },
    execute: async (interaction: CommandInteraction) => {
        const isAdmin = (interaction.member as GuildMember).permissions.has("ADMINISTRATOR") as boolean;
        const isInDwarfGuild = interaction.guildId === degenDwarfDiscordGuildID;
        return interaction.reply({ 
            embeds: MainPage.embed(isAdmin, isInDwarfGuild), 
            components: MainPage.buttonRows(isAdmin, isInDwarfGuild), 
            ephemeral: isAdmin 
        });
    }
};