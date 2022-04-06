import { CommandInteraction } from "discord.js";
import { Command } from "src/datamodel/Command";

export const HelpCommand: Command = {
    name: "help",
    description: "Returns helpful information around the commands and bot functionality.",
    defaultPermission: true,
    permissions: async () => { return []; },
    execute: async (interaction: CommandInteraction) => {
        return interaction.reply({ content: "TODO HELP" });
    }
};