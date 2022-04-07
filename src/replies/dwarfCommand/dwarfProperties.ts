import { CommandInteraction, MessageEmbed } from "discord.js";
import { mintAddress } from "../../utilities/dotenv";
import { Dwarf } from "../../datamodel/Dwarf";
import { fetchDwarf } from "../../utilities/dwarfData/fetchDwarf";
import { DwarfCommandOptionNames } from "../../commands/DwarfCommand";
import { getPercentageForTrait } from "../../datamodel/Collection";
import { collection } from "../../setup/setCollection";

export async function dwarfProperties(interaction: CommandInteraction) {
    await interaction.deferReply();
    
    const dwarfNumber = interaction.options.getInteger(DwarfCommandOptionNames.dwarfNumber);
    if (!dwarfNumber) {
        return interaction.editReply({ content: "Please provide a valid dwarfnumber." });
    }
    try {
        const dwarf: Dwarf = await fetchDwarf(dwarfNumber);
        let rarityScore = 0;
        dwarf.attributes.forEach(attribute => {
            attribute.rarity = getPercentageForTrait(collection, attribute.name, attribute.value);
            rarityScore += 1 / attribute.rarity;
        });
        return interaction.editReply({ embeds: [
            new MessageEmbed()
            .setColor("RANDOM")
            .setTitle(dwarf.name)
            .setURL(`https://opensea.io/assets/${mintAddress}/${dwarfNumber}`)
            .addFields(dwarf.attributes.map(
                attribute => ({ 
                    name: attribute.name, 
                    value: `${attribute.value} (${(attribute.rarity * 100).toFixed(2)} %)` 
                })
            ))
            .setImage(dwarf.imageUrl.toString())
            .setFooter({ text: `Rarity-Score: ${rarityScore.toFixed(0)}. Higher is better.` })
        ] });
    } catch (e) {
        if (!(e instanceof Error)) { throw e; }
        return interaction.editReply({ content: e.message });
    }
    

    
}