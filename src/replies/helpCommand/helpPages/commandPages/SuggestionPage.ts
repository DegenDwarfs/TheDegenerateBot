import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../../../datamodel/Buttons";
import { HelpPage } from "../../../../datamodel/HelpPage";
import { backButton, doneButton, homeButton } from "../../../../datamodel/HelpPageButtons";

const description = `
Use this command to make a helpfull suggestion to improve the community.
Both a title and a description are required.
`;

export const SuggestionsPage: HelpPage = {
    embed: () => {
        return [
            new MessageEmbed()
            .setColor("#000")
            .setTitle("Make a suggestion")
            .setDescription(description)
            .addField("Syntax", "/suggestion")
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