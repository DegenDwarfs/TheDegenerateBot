import { CommandInteraction, MessageEmbed } from "discord.js";
import { Command } from "../datamodel/Command";
import { Gas } from "../datamodel/Gas";
import { fetchGas } from "../utilities/fetchGas";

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
                    .addField("Fastest", `⛽ ${(gas.fastest / 10).toFixed(0)} gwei | ⏲️ ${gas.fastestWait.toFixed(1)} min`)
                    .addField("Fast", `⛽ ${(gas.fast / 10).toFixed(0)} gwei | ⏲️ ${gas.fastWait.toFixed(1)} min`)
                    .addField("Average", `⛽ ${(gas.average / 10).toFixed(0)} gwei | ⏲️ ${gas.avgWait.toFixed(1)} min`)
                    .addField("Low", `⛽ ${(gas.safeLow / 10).toFixed(0)} gwei | ⏲️ ${gas.safeLowWait.toFixed(1)} min`)
                    .setTimestamp();
                return interaction.reply({ embeds: [embed] });
            }
            return interaction.reply({ content: "Unable to fetch gas.", ephemeral: true });
        }
        catch {
            return interaction.reply({ content: "Unable to fetch gas.", ephemeral: true });
        }
    }
};