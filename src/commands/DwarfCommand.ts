import { CommandInteraction, Constants } from "discord.js";
import { Command } from "../datamodel/Command";
import { dwarfProperties } from "../replies/dwarfCommand/dwarfProperties";

export enum DwarfCommandOptionNames {
    // Subcommands
    properties = "properties",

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
        }
    ],
    permissions: async () => { return []; },
    execute: async (interaction: CommandInteraction) => {
        if (interaction.options.getSubcommand() === DwarfCommandOptionNames.properties) {
            dwarfProperties(interaction);
        }
    }
};