import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../../../datamodel/Buttons";
import { HelpPage } from "../../../../datamodel/HelpPage";
import { backButton, doneButton, homeButton } from "../HelpPageButtons";

export const TimestampConversionPage: HelpPage = {
    embed: [
        new MessageEmbed()
        .setColor("#000")
        .setTitle("Automatic time/date conversion")
        .setDescription("TODO DESCRIPTION")
    ],
    buttonRows: (isAdmin: boolean, isInDwarfGuild: boolean) => {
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