import { CommandInteraction, MessageEmbed } from "discord.js";
import { Address, fetchBalance } from "../../utilities/etherscan/fetchBalance";

export async function getBalanceReply(interaction: CommandInteraction, title: string, address: Address) {
    try {
        const balance: string = await fetchBalance(address);
        if (balance) {
            return interaction.reply({ ephemeral: true, embeds: [
                new MessageEmbed()
                .setTitle(title)
                .setURL(`https://etherscan.io/address/${address}`)
                .setThumbnail("https://degendwarfs.io/static/media/degen-dwarfs.ceeb8582.png")
                .addFields(
                    { name: "Address", value: address },
                    { name: "Value", value: `${balance} ETH` }
                )
                .setTimestamp()
            ] });
        }
    } catch {
        return interaction.reply({ content: "Unable to fetch balance.", ephemeral: true });
    }
    return interaction.reply({ content: "Unable to fetch balance.", ephemeral: true });
}