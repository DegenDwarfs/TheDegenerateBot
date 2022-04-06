import { CommandInteraction, Constants } from "discord.js";
import { Command } from "../datamodel/Command";
import { timestamp } from "../replies/timestampCommand/timestamp";

export enum TimestampCommandOptionNames {
    time = "time",
    date = "date",
    timezone = "timezone"
}

export const TimestampCommand: Command = {
    name: "timestamp",
    description: "Provides a given time (and date) converted into a discord timestamp.",
    defaultPermission: true,
    options: [
        {
            name: TimestampCommandOptionNames.time,
            description: "The time to be converted. The format is `H:m` (24h).",
            type: Constants.ApplicationCommandOptionTypes.STRING,
            required: true
        },
        {
            name: TimestampCommandOptionNames.date,
            description: "The date to be converted. The format is `D.M.YYYY`.",
            type: Constants.ApplicationCommandOptionTypes.STRING
        },
        {
            name: TimestampCommandOptionNames.timezone,
            description: "The timezone of the given time (and date). For example: `America/Los_Angeles`.",
            type: Constants.ApplicationCommandOptionTypes.STRING
        }
    ],
    permissions: async () => { return []; },
    execute: async (interaction: CommandInteraction) => {
        timestamp(interaction);
    }
};