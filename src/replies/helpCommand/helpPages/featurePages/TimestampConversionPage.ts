import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../../../datamodel/Buttons";
import { HelpPage } from "../../../../datamodel/HelpPage";
import { backButton, doneButton, homeButton, timezoneButton } from "../../../../datamodel/HelpPageButtons";

const description = `
If you used the timezone command to set your timezone, the bot will scan your messages and look out for times/dates to automatically convert.
If he detects something to convert, he will present options of how to process the conversion. 

**Conversion options**
1. Do nothing
2. Convert, but keep the original message.
3. Convert and delete the original message.

**Required formats** 
For the bot to be able to pick up times and dates, they need to be written down in a specific format:
- Times -> \`H:m\`, for example:  \`1:\` or \`23:59\`.
- Dates -> \`D.M.YYYY\`, for example: \`1.1.2022\` or \`31.12.2022\`.
- Date & Time -> \`D.M.YYYY H:m\`, for example: \`1.1.2022 1:1\` or \`32.12.2022 23:59\`.
`;

export const TimestampConversionPage: HelpPage = {
    embed: () => {
        return [
            new MessageEmbed()
            .setColor("#000")
            .setTitle("Automatic time/date conversion")
            .setDescription(description)
        ];
    },
    buttonRows: () => {
        return [
            new MessageActionRow()
            .addComponents(
                timezoneButton()
            ),
            new MessageActionRow()
            .addComponents(
                backButton(HelpButton.features),
                homeButton(),
                doneButton()
            )
        ];
    }
};