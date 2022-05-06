import { InteractionReplyOptions, MessageEmbed } from "discord.js";
import { Gas } from "src/datamodel/Gas";

export function makeEtherscanGasReply(gas: Gas): InteractionReplyOptions {
    return {
        embeds: [
            new MessageEmbed()
            .setColor("RANDOM")
            .setTitle("Etherscan - Current Gas Prices")
            .setURL("https://etherscan.io/gastracker")
            .addField("Fast", `⛽ ${gas.FastGasPrice} gwei`)
            .addField("Safe", `⛽ ${gas.SafeGasPrice} gwei`)
            .addField("Proposed", `⛽ ${gas.ProposeGasPrice} gwei`)
            .setTimestamp()
        ]
    };
}