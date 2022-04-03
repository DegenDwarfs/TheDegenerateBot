import { BaseCommandInteraction, MessageEmbed } from "discord.js";
import { mintAddress } from "../../utilities/dotenv";
import { Dwarf } from "../../datamodel/Dwarf";
import { fetchDwarf } from "../../utilities/dwarfData/fetchDwarf";

export async function dwarfProperties(interaction: BaseCommandInteraction) {
    if (!interaction.isCommand()) return;
    await interaction.deferReply();
    
    const dwarfNumber = interaction.options.getInteger("dwarfnumber");
    if (!dwarfNumber) {
        return interaction.editReply({ content: "Please provide a valid dwarfnumber." });
    }
    try {
        const dwarf: Dwarf = await fetchDwarf(dwarfNumber);
        return interaction.editReply({ embeds: [
            new MessageEmbed()
            .setColor("RANDOM")
            .setTitle(dwarf.name)
            .setURL(`https://opensea.io/assets/${mintAddress}/${dwarfNumber}`)
            .addFields(dwarf.attributes)
            .setImage(dwarf.imageUrl.toString())
        ] });
    } catch (e) {
        if (!(e instanceof Error)) { throw e; }
        return interaction.editReply({ content: e.message });
    }
    

    
}