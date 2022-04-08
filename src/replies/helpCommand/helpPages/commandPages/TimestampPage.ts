import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../../../datamodel/Buttons";
import { HelpPage } from "../../../../datamodel/HelpPage";
import { backButton, doneButton, homeButton, nextButton, previousButton } from "../HelpPageButtons";

export const TimestampPage: HelpPage = {
    embed: [
        new MessageEmbed()
        .setColor("#000")
        .setTitle("Timestamp command")
        .setDescription("TODO DESCRIPTION")
    ],
    buttonRows: (isAdmin: boolean, isInDwarfGuild: boolean) => {
        return [
            new MessageActionRow()
            .addComponents(
                previousButton(HelpButton.timezone),
                backButton(HelpButton.commands),
                homeButton(),
                nextButton(HelpButton.gas),
                doneButton()
            )
        ];
    }
};