import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../datamodel/Buttons";
import { HelpPage } from "../../datamodel/HelpPage";
import { doneButton, homeButton } from "../../datamodel/HelpPageButtons";

const description = `
There are currently no features implemented.
`;

export const SecretFeaturesPage: HelpPage = {
    embed: () => {
        return [
            new MessageEmbed()
            .setColor("#AA0000")
            .setTitle("Features")
            .setDescription(description)
        ];
    },
    buttonRows: () => {
        return [
            new MessageActionRow()
            .addComponents(
                homeButton(HelpButton.secretHome),
                doneButton()
            )
        ];
    }
};