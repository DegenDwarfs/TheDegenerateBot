import { CommandInteraction, MessageEmbed } from "discord.js";
import { timezoneRegEx } from "../../utilities/dateHandling";
import { listTimeZones } from "timezone-support";

const defaultDescription = `
Below, you find a list of available timezones.
If you still don't know which one to choose, have a look at this [wikipedia entry](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).


`; 

export async function listAmericanTimezones(interaction: CommandInteraction) {
    let description = defaultDescription;
    listTimeZones().forEach(timezone => {
        if (timezoneRegEx.test(timezone) && timezone.includes("America")) {
            description += timezone;
            description += "\n";
        }
    });

    interaction.reply({
        ephemeral: true,
        embeds: [
            new MessageEmbed()
            .setTitle("Available American Timezones")
            .setDescription(description)
        ]
    });
}

export async function listEuropeanTimezones(interaction: CommandInteraction) {
    let description = defaultDescription;
    listTimeZones().forEach(timezone => {
        if (timezoneRegEx.test(timezone) && timezone.includes("Europe")) {
            description += timezone;
            description += "\n";
        }
    });

    interaction.reply({
        ephemeral: true,
        embeds: [
            new MessageEmbed()
            .setTitle("Available European Timezones")
            .setDescription(description)
        ]
    });
}

export async function listAsianTimezones(interaction: CommandInteraction) {
    let description = defaultDescription;
    listTimeZones().forEach(timezone => {
        if (timezoneRegEx.test(timezone) && timezone.includes("Asia")) {
            description += timezone;
            description += "\n";
        }
    });

    interaction.reply({
        ephemeral: true,
        embeds: [
            new MessageEmbed()
            .setTitle("Available Asian Timezones")
            .setDescription(description)
        ]
    });
}

export async function listOtherTimezones(interaction: CommandInteraction) {
    let description = defaultDescription;
    listTimeZones().forEach(timezone => {
        if (
            timezoneRegEx.test(timezone) && 
            !timezone.includes("America") && 
            !timezone.includes("Europe") && 
            !timezone.includes("Asia")
            ) {
            description += timezone;
            description += "\n";
        }
    });

    interaction.reply({
        ephemeral: true,
        embeds: [
            new MessageEmbed()
            .setTitle("Available Other Timezones")
            .setDescription(description)
        ]
    });
}