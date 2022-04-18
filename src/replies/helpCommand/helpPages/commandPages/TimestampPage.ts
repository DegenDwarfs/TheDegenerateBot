import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../../../datamodel/Buttons";
import { HelpPage } from "../../../../datamodel/HelpPage";
import { backButton, doneButton, homeButton, timezoneButton } from "../../../../datamodel/HelpPageButtons";

const description = `
Use this command to generate a discord timestamp out of the inputs.
The time parameter is required, date and timezone are not.
If there is no date given, the command is going to take the current day.
If there is no timezone given, the command is going use the UTC timezone, 
except if the user already has a timezone set via the respective command. 
`;

const timeField = `
The time the timestamp should show. This parameter is required. 
The format is \`H:m\`, for example \`1:1\` or \`23:59\`.
`;

const dateField = `
The date the timestamp should show. This parameter is optional. 
The format is \`D.M.YYYY\`, for example \`1.1.2022\` or \`31.12.2022\`.
`;

const timezoneField = `
The timezone the timestamp should show. This parameter is optional. 
Examples are \`America/Los_Angeles\` or \`Europe/Berlin\`.
`;

export const TimestampPage: HelpPage = {
    embed: () => {
        return [
            new MessageEmbed()
            .setColor("#000")
            .setTitle("Timestamp generation")
            .setDescription(description)
            .addField("Syntax", "/timestamp `<time>` `<date>` `<timezone>`")
            .addField("Parameter - time", timeField)
            .addField("Parameter - date", dateField)
            .addField("Parameter - timezone", timezoneField)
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
                backButton(HelpButton.commands),
                homeButton(),
                doneButton()
            )
        ];
    }
};