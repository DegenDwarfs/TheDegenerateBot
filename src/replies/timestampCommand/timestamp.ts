import { CommandInteraction } from "discord.js";
import { dateRegEx, processTimezone, timeRegEx } from "../../utilities/dateHandling";
import { parseFromTimeZone } from "date-fns-timezone";
import { time } from "@discordjs/builders";
import { TimestampCommandOptionNames } from "../../commands/TimestampCommand";
import { timezonesDB } from "../../utilities/kevy";

export async function timestamp(interaction: CommandInteraction) {
    const iTime = interaction.options.getString(TimestampCommandOptionNames.time);
    if (!iTime) return interaction.reply({ content: "Please provide a non-empty time", ephemeral: true });
    if (!timeRegEx.test(iTime)) return interaction.reply({ content: "The time format is `H:m` (24h).", ephemeral: true });

    let timezone: string;
    const iTimezone = interaction.options.getString(TimestampCommandOptionNames.timezone);
    if (iTimezone) {
        try {
            timezone = processTimezone(iTimezone);
        } catch (error) {
            if (!(error instanceof Error)) { throw error; }
            return interaction.reply({ content: error.message, ephemeral: true });
        }
    } else {
        if (interaction.guildId) {
            const userTimezone = await timezonesDB(interaction.guildId).get(interaction.user.id);
            if (userTimezone) {
                timezone = userTimezone;
            } else {
                timezone = "UTC";
            }
        } else {
            timezone = "UTC";
        }
    }

    let date: string;
    const iDate = interaction.options.getString(TimestampCommandOptionNames.date);
    if (iDate) {
        if (!dateRegEx.test(iDate)) return interaction.reply({ content: "The date format is `D.M.YYYY`).", ephemeral: true });
        date = iDate;
    } else {
        let today = new Date();
        today = parseFromTimeZone(`${today.getDate()}.${today.getMonth() + 1}.${today.getFullYear()} ${iTime}`, "D.M.YYYY H:m", { timeZone: timezone });
        date = `${today.getDate()}.${today.getMonth() + 1}.${today.getFullYear()}`;
    }

    const parsedDate = parseFromTimeZone(`${date} ${iTime}`, "D.M.YYYY H:m", { timeZone: timezone });
    const timestamp = time(parsedDate);
    return interaction.reply({ content: `Your timestamp, resulting in ${timestamp}, is: \`${timestamp}\`.` });
}