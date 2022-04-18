import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../../../datamodel/Buttons";
import { HelpPage } from "../../../../datamodel/HelpPage";
import { backButton, doneButton, homeButton } from "../../../../datamodel/HelpPageButtons";

const randomDescription = `
This command will display the image and the traits with its statistics of a random dwarf.
`;

const specificDescription = `
This command will display the image and the traits with its statistics of a specific dwarf.
The number of the dwarf to be displayed needs to be provided.
`;

export const DwarfPage: HelpPage = {
    embed: () => {
        return [
            new MessageEmbed()
            .setColor("#0000AA")
            .setTitle("Show a random DD NFT")
            .setDescription(randomDescription)
            .setThumbnail("https://degendwarfs.io/static/media/degen-dwarfs.ceeb8582.png")
            .addField("Syntax", "/dwarf random")
            .addField("Permissions", "Everyone on the Degen Dwarf Discord"),
            new MessageEmbed()
            .setColor("#0000AA")
            .setTitle("Show a specific DD NFT")
            .setDescription(specificDescription)
            .setThumbnail("https://degendwarfs.io/static/media/degen-dwarfs.ceeb8582.png")
            .addField("Syntax", "/dwarf properties `<dwarfnumber>`")
            .addField("Parameter - dwarfnumber", "Insert a number within the range of the collection size.")
            .addField("Permissions", "Everyone on the Degen Dwarf Discord")
        ];
    },
    buttonRows: () => {
        return [
            new MessageActionRow()
            .addComponents(
                backButton(HelpButton.commands),
                homeButton(),
                doneButton()
            )
        ];
    }
};