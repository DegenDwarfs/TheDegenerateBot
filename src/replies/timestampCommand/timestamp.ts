import { BaseCommandInteraction } from "discord.js";
import { dateRegEx, guessClosestTimezones, timeRegEx, timezoneRegEx } from "../../utilities/dateHandling";
import { findTimeZone } from "timezone-support";
import { parseFromTimeZone } from "date-fns-timezone";
import { time } from "@discordjs/builders";

export async function timestamp(interaction: BaseCommandInteraction) {
    if (!interaction.isCommand()) return;

    const iTime = interaction.options.getString("time");
    if (!iTime) return interaction.reply({ content: "Please provide a non-empty time", ephemeral: true });
    if (!timeRegEx.test(iTime)) return interaction.reply({ content: "The time format is `H:m` (24h).", ephemeral: true });

    let date: string;
    const iDate = interaction.options.getString("date");
    if (iDate) {
        if (!dateRegEx.test(iDate)) return interaction.reply({ content: "The date format is `D.M.YYYY`).", ephemeral: true });
        date = iDate;
    } else {
        const today = new Date();
        date = `${today.getDate()}.${today.getMonth()}.${today.getFullYear()}`;
    }

    let timezone: string;
    const iTimezone = interaction.options.getString("timezone");
    if (iTimezone) {
        try {
            const foundTimezone = findTimeZone(iTimezone);
            if (timezoneRegEx.test(foundTimezone.name)) {
                timezone = foundTimezone.name;
            } else {
                return interaction.reply({ content: guessClosestTimezones(iTimezone), ephemeral: true });
            }
        } catch {
            return interaction.reply({ content: guessClosestTimezones(iTimezone), ephemeral: true });
        }
    } else {
        timezone = "UTC";
    }

    const parsedDate = parseFromTimeZone(`${date} ${iTime}`, "D.M.YYYY H:m", { timeZone: timezone });
    const timestamp = time(parsedDate);
    return interaction.reply({ content: `Your timestamp, resulting in ${timestamp}, is: \`${timestamp}\`.` });
}