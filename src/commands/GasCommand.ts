import { CommandInteraction, MessageEmbed } from "discord.js";
import { Command } from "../datamodel/Command";
import { Gas } from "../datamodel/Gas";
import { fetchGas } from "../utilities/etherscan/fetchGas";

export const GasCommand: Command = {
    name: "gas",
    description: "Returns the current gas prices",
    defaultPermission: true,
    permissions: async () => { return []; },
    execute: async (interaction: CommandInteraction) => {
        try {
            const gas: Gas = await fetchGas();
            if (gas) {
                const embed = new MessageEmbed()
                    .setColor("RANDOM")
                    .addField("Fast", `⚡ ${gas.fast}`, true)
                    .addField("Normal", `⚖️ ${gas.normal}`, true)
                    .addField("Slow", `🐢 ${gas.slow}`, true);
                return interaction.reply({ embeds: [embed] });
            }
            return interaction.reply({ content: "Unable to fetch gas.", ephemeral: true });
        }
        catch {
            return interaction.reply({ content: "Unable to fetch gas.", ephemeral: true });
        }
    }
};