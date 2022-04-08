import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../../datamodel/Buttons";
import { HelpPage } from "../../../datamodel/HelpPage";
import { doneButton, homeButton, previousButton, timestampConversion } from "./HelpPageButtons";

export const FeaturesPage: HelpPage = {
    embed: [
        new MessageEmbed()
        .setColor("#000")
        .setTitle("Features")
        .setDescription("TODO DESCRIPTION")
    ],
    buttonRows: (isAdmin: boolean, isInDwarfGuild: boolean) => {
        return [
            new MessageActionRow()
            .addComponents(
                timestampConversion()
            ),
            new MessageActionRow()
            .addComponents(
                previousButton(HelpButton.commands),
                homeButton(),
                doneButton()
            )
        ];
    }
};