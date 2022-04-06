import { CommandInteraction, MessageEmbed } from "discord.js";
import { mintAddress } from "../../utilities/dotenv";
import { Dwarf } from "../../datamodel/Dwarf";
import { fetchDwarf } from "../../utilities/dwarfData/fetchDwarf";
import { DwarfCommandOptionNames } from "../../commands/DwarfCommand";

export async function dwarfProperties(interaction: CommandInteraction) {
    await interaction.deferReply();
    
    const dwarfNumber = interaction.options.getInteger(DwarfCommandOptionNames.dwarfNumber);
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