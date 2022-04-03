import { BaseCommandInteraction, Constants } from "discord.js";
import { Command } from "../datamodel/Command";
import { dwarfProperties } from "../replies/dwarfCommand/dwarfProperties";

export const DwarfCommand: Command = {
    name: "dwarf",
    description: "Everything aroung the Degen Dwarf ecosystem.",
    defaultPermission: true,
    options: [
        {
            name: "properties",
            description: "Displays the properties of a dwarf",
            type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND,
            options: [
                {
                    name: "dwarfnumber",
                    description: "The number of the dwarf you want to display the properties of.",
                    type: Constants.ApplicationCommandOptionTypes.INTEGER,
                    required: true
                }
            ]
        }
    ],
    permissions: () => { return []; },
    execute: async (interaction: BaseCommandInteraction) => {
        if (!interaction.isCommand()) return;

        if (interaction.options.getSubcommand() === "properties") {
            dwarfProperties(interaction);
        }
    }
};