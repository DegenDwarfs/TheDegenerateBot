import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../../../datamodel/Buttons";
import { HelpPage } from "../../../../datamodel/HelpPage";
import { backButton, doneButton, homeButton, nextButton, previousButton } from "../HelpPageButtons";

export const BalancePage: HelpPage = {
    embed: [
        new MessageEmbed()
        .setColor("#AA0000")
        .setTitle("Balance command")
        .setDescription("TODO DESCRIPTION")
    ],
    buttonRows: (isAdmin: boolean, isInDwarfGuild: boolean) => {
        return [
            new MessageActionRow()
            .addComponents(
                previousButton(isInDwarfGuild ? HelpButton.dwarf : HelpButton.gas),
                backButton(HelpButton.commands),
                homeButton(),
                nextButton(isAdmin ? HelpButton.reaction : HelpButton.timezone),
                doneButton()
            )
        ];
    }
};