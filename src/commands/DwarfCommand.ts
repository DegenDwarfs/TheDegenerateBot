import { CommandInteraction, Constants } from "discord.js";
import { collection } from "../setup/setCollection";
import { Command } from "../datamodel/Command";
import { dwarfProperties } from "../replies/dwarfCommand/dwarfProperties";

enum DwarfCommandOptionNames {
    // Subcommands
    properties = "properties",
    randomProperties = "random",

    // Parameters
    dwarfNumber = "dwarfnumber",
}

export const DwarfCommand: Command = {
    name: "dwarf",
    description: "Everything aroung the Degen Dwarf ecosystem.",
    defaultPermission: true,
    options: [
        {
            name: DwarfCommandOptionNames.properties,
            description: "Displays the properties of a dwarf",
            type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND,
            options: [
                {
                    name: DwarfCommandOptionNames.dwarfNumber,
                    description: "The number of the dwarf you want to display the properties of.",
                    type: Constants.ApplicationCommandOptionTypes.INTEGER,
                    required: true
                }
            ]
        }, 
        {
            name: DwarfCommandOptionNames.randomProperties,
            description: "Displays the properties of a random dwarf",
            type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND
        }
    ],
    permissions: async () => { return []; },
    execute: async (interaction: CommandInteraction) => {
        switch (interaction.options.getSubcommand()) {
            case DwarfCommandOptionNames.properties: {
                const dwarfNumber = interaction.options.getInteger(DwarfCommandOptionNames.dwarfNumber);
                if (!dwarfNumber) {
                    return await interaction.editReply({ content: "Please provide a valid dwarfnumber." });
                }
                dwarfProperties(interaction, dwarfNumber);
                break;
            }
            case DwarfCommandOptionNames.randomProperties: {
                const randomNumber = Math.floor(Math.random() * (collection.totalSuppy + 1));
                dwarfProperties(interaction, randomNumber);
                break;
            }
            default:
                break;
        }
    }
};