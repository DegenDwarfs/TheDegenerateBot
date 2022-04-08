import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../../../datamodel/Buttons";
import { HelpPage } from "../../../../datamodel/HelpPage";
import { backButton, doneButton, homeButton, nextButton, previousButton } from "../HelpPageButtons";

export const GasPage: HelpPage = {
    embed: [
        new MessageEmbed()
        .setColor("#000")
        .setTitle("Gas command")
        .setDescription("TODO DESCRIPTION")
    ],
    buttonRows: (isAdmin: boolean, isInDwarfGuild: boolean) => {
        return [
            new MessageActionRow()
            .addComponents(
                previousButton(HelpButton.timestamp),
                backButton(HelpButton.commands),
                homeButton(),
                nextButton(isInDwarfGuild ? HelpButton.dwarf : isAdmin ? HelpButton.balance : HelpButton.timezone),
                doneButton()
            )
        ];
    }
};