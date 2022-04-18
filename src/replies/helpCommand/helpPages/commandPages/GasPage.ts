import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../../../datamodel/Buttons";
import { HelpPage } from "../../../../datamodel/HelpPage";
import { backButton, doneButton, homeButton } from "../../../../datamodel/HelpPageButtons";

export const GasPage: HelpPage = {
    embed: () => {
        return [
            new MessageEmbed()
            .setColor("#000")
            .setTitle("Gas request")
            .setDescription("Use this command to fetch and display the current gas prices.")
            .addField("Syntax", "/gas")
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