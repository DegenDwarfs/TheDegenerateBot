import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../../../datamodel/Buttons";
import { HelpPage } from "../../../../datamodel/HelpPage";
import { backButton, doneButton, homeButton, timestampButton, timestampConversionButton } from "../../../../datamodel/HelpPageButtons";

const setTimezoneDescription = `
Use this command to set a timezone for yourself to enable the bots time/date autoconversion feature.
If you have a timezone configured, the bot will scan your messages for time and/or date inputs.
If he detects any, he will then give you options to convert them automatically for you.
For further details, click the respective button below.
The timezone set here is also utilized in the timestamp command.
`;

const deleteTimezoneDescription = `
Use this command to delete the timezone you have set for yourself.
This will disable the automatic conversion functionality.
`;

const timezoneField = `
The timezone you want the bot to use for the automatic conversion.
Examples are \`America/Los_Angeles\` or \`Europe/Berlin\`.
`;

const timezoneList = `
If you are not sure, which timezone to pick, you can list all available timezones.
This list is split into America, Europe, Asia and Others.
Timezones appart from this list may exist, but are not supported.
Included in each list is also a link to a wikipedia entry where the timezones are mapped to countries.
`;

export const TimezonePage: HelpPage = {
    embed: () => {
        return [
            new MessageEmbed()
            .setColor("#000")
            .setTitle("Set a timezone")
            .setDescription(setTimezoneDescription)
            .addField("Syntax", "/timezone set `<timezone>`")
            .addField("Parameter - timezone", timezoneField),
            new MessageEmbed()
            .setColor("#000")
            .setTitle("Delete a timezone")
            .setDescription(deleteTimezoneDescription)
            .addField("Syntax", "/timezone delete"),
            new MessageEmbed()
            .setColor("#000")
            .setTitle("Display a timezone list")
            .setDescription(timezoneList)
            .addField("Syntax", "/timezone list america")
            .addField("Syntax", "/timezone list europe")
            .addField("Syntax", "/timezone list asia")
            .addField("Syntax", "/timezone list other")
        ];
    },
    buttonRows: () => {
        return [
            new MessageActionRow()
            .addComponents(
                timestampConversionButton(),
                timestampButton()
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