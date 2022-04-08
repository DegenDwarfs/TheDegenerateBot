import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../../../datamodel/Buttons";
import { HelpPage } from "../../../../datamodel/HelpPage";
import { backButton, doneButton, homeButton, nextButton, previousButton } from "../HelpPageButtons";

export const ReactionPage: HelpPage = {
    embed: [
        new MessageEmbed()
        .setColor("#AA0000")
        .setTitle("Reaction command")
        .setDescription("TODO DESCRIPTION")
    ],
    buttonRows: (isAdmin: boolean, isInDwarfGuild: boolean) => {
        return [
            new MessageActionRow()
            .addComponents(
                previousButton(isAdmin ? HelpButton.balance : isInDwarfGuild ? HelpButton.dwarf : HelpButton.gas),
                backButton(HelpButton.commands),
                homeButton(),
                nextButton(HelpButton.timezone),
                doneButton()
            )
        ];
    }
};