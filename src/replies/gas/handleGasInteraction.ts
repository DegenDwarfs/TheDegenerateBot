import { CommandInteraction } from "discord.js";
import { Gas } from "../../datamodel/Gas";
import { fetchGas } from "../../utilities/fetchGas";
import { UnableToFetchGas } from "./GasReplies";
import { makeEtherscanGasReply } from "./makeGasReply";

export async function handleGasInteraction(interaction: CommandInteraction) {
    try {
        const gas: Gas = await fetchGas();
        if (gas) {
            return interaction.reply(makeEtherscanGasReply(gas));
        }
        return interaction.reply(UnableToFetchGas);
    }
    catch {
        return interaction.reply(UnableToFetchGas);
    }
}