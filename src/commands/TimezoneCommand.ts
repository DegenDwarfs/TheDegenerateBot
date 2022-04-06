import { 
    ApplicationCommandChoicesData,
    ApplicationCommandSubCommandData, 
    CommandInteraction, 
    Constants
} from "discord.js";
import { Command } from "src/datamodel/Command";
import { deleteTimezone } from "../replies/timezoneCommand/deleteTimezone";
import { setTimezone } from "../replies/timezoneCommand/setTimezone";

const timezoneOption: ApplicationCommandChoicesData = {
    name: "timezone",
    description: "The timezone you want to use for the conversions.",
    type: Constants.ApplicationCommandOptionTypes.STRING,
    required: true
};

const setTimezoneSubcommand: ApplicationCommandSubCommandData = {
    name: "set",
    description: "Set your local timezone.",
    type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND,
    options: [
        timezoneOption
    ]
};

const deleteTimezoneSubcommand: ApplicationCommandSubCommandData = {
    name: "delete",
    description: "Delete your local timezone.",
    type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND
};

export const TimezoneCommand: Command = {
    name: "timezone",
    description: "Set/Delete your local timezone to use it for automatic time/date conversions.",
    defaultPermission: true,
    options: [
        setTimezoneSubcommand,
        deleteTimezoneSubcommand
    ],
    permissions: async () => { return []; },
    execute: async (interaction: CommandInteraction) => {
        const subcommand = interaction.options.getSubcommand();
        switch (subcommand) {
            case "set":
                setTimezone(interaction);
                break;

            case "delete":
                deleteTimezone(interaction);
                break;
        
            default:
                break;
        }
    }
};