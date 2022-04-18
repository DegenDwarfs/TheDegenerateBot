import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpPage } from "../../../datamodel/HelpPage";
import { doneButton, homeButton, timestampConversionButton } from "../../../datamodel/HelpPageButtons";

const description = `
**Timestamp Conversion**
Will automatically convert times and dates within your messages into the corresponding discord timestamps.
Don't worry about timezones any more, just write everything down in your own timezone and let the bot convert it for you.
`;

export const FeaturesPage: HelpPage = {
    embed: () => {
        return [
            new MessageEmbed()
            .setColor("#000")
            .setTitle("Features")
            .setDescription(description)
        ];
    },
    buttonRows: () => {
        return [
            new MessageActionRow()
            .addComponents(
                timestampConversionButton()
            ),
            new MessageActionRow()
            .addComponents(
                homeButton(),
                doneButton()
            )
        ];
    }
};