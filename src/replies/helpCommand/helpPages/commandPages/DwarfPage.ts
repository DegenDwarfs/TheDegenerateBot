import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../../../datamodel/Buttons";
import { HelpPage } from "../../../../datamodel/HelpPage";
import { backButton, doneButton, homeButton, nextButton, previousButton } from "../HelpPageButtons";

export const DwarfPage: HelpPage = {
    embed: [
        new MessageEmbed()
        .setColor("#0000AA")
        .setTitle("Dwarf command")
        .setDescription("TODO DESCRIPTION")
        .setThumbnail("https://degendwarfs.io/static/media/degen-dwarfs.ceeb8582.png")
    ],
    buttonRows: (isAdmin: boolean, isInDwarfGuild: boolean) => {
        return [
            new MessageActionRow()
            .addComponents(
                previousButton(HelpButton.gas),
                backButton(HelpButton.commands),
                homeButton(),
                nextButton(isAdmin ? HelpButton.balance : HelpButton.timezone),
                doneButton()
            )
        ];
    }
};