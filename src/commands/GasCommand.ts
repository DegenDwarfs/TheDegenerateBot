import { CommandInteraction } from "discord.js";
import { Command } from "../datamodel/Command";
import { handleGasInteraction } from "../replies/gas/handleGasInteraction";

export const GasCommand: Command = {
    name: "gas",
    description: "Returns the current gas prices.",
    defaultPermission: true,
    permissions: async () => { return []; },
    execute: async (interaction: CommandInteraction) => {
        handleGasInteraction(interaction);
    }
};