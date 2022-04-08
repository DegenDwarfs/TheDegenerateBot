import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../../../datamodel/Buttons";
import { HelpPage } from "../../../../datamodel/HelpPage";
import { backButton, doneButton, homeButton, nextButton, previousButton } from "../HelpPageButtons";

export const TimezonePage: HelpPage = {
    embed: [
        new MessageEmbed()
        .setColor("#000")
        .setTitle("Timezone command")
        .setDescription("TODO DESCRIPTION")
    ],
    buttonRows: (isAdmin: boolean, isInDwarfGuild: boolean) => {
        return [
            new MessageActionRow()
            .addComponents(
                previousButton(isAdmin ? HelpButton.reaction : isInDwarfGuild ? HelpButton.dwarf : HelpButton.gas),
                backButton(HelpButton.commands),
                homeButton(),
                nextButton(HelpButton.timestamp),
                doneButton()
            )
        ];
    }
};