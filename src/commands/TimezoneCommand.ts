import { 
    ApplicationCommandChoicesData,
    ApplicationCommandSubCommandData, 
    ApplicationCommandSubGroupData, 
    CommandInteraction, 
    Constants
} from "discord.js";
import { Command } from "src/datamodel/Command";
import { 
    listAmericanTimezones,
    listEuropeanTimezones,
    listAsianTimezones,
    listOtherTimezones
} from "../replies/timezoneCommand/listTimezones";
import { deleteTimezone } from "../replies/timezoneCommand/deleteTimezone";
import { setTimezone } from "../replies/timezoneCommand/setTimezone";

export enum TimezoneCommandOptionsName {
    // Subcommandgroups
    list = "list",

    //Subcommands
    set = "set",
    delete = "delete",
    america = "america",
    europe = "europe",
    asia = "asia",
    other = "other",

    // Parameters
    timezone = "timezone"
}

const timezoneOption: ApplicationCommandChoicesData = {
    name: "timezone",
    description: "The timezone you want to use for the conversions.",
    type: Constants.ApplicationCommandOptionTypes.STRING,
    required: true
};

const setTimezoneSubcommand: ApplicationCommandSubCommandData = {
    name: TimezoneCommandOptionsName.set,
    description: "Set your local timezone.",
    type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND,
    options: [
        timezoneOption
    ]
};

const deleteTimezoneSubcommand: ApplicationCommandSubCommandData = {
    name: TimezoneCommandOptionsName.delete,
    description: "Delete your local timezone.",
    type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND
};

const listTimezonesSubcommandGroup: ApplicationCommandSubGroupData = {
    name: TimezoneCommandOptionsName.list,
    description: "List all available timezones",
    type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND_GROUP,
    options: [
        {
            name: TimezoneCommandOptionsName.america,
            description: "List all american timezones.",
            type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND
        },
        {
            name: TimezoneCommandOptionsName.europe,
            description: "List all european timezones.",
            type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND
        },
        {
            name: TimezoneCommandOptionsName.asia,
            description: "List all asian timezones.",
            type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND
        },
        {
            name: TimezoneCommandOptionsName.other,
            description: "List all other timezones.",
            type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND
        }
    ]
};

export const TimezoneCommand: Command = {
    name: TimezoneCommandOptionsName.timezone,
    description: "Set/Delete your local timezone to use it for automatic time/date conversions.",
    defaultPermission: true,
    options: [
        setTimezoneSubcommand,
        deleteTimezoneSubcommand,
        listTimezonesSubcommandGroup
    ],
    permissions: async () => { return []; },
    execute: async (interaction: CommandInteraction) => {
        const subcommand = interaction.options.getSubcommand();
        switch (subcommand) {
            case TimezoneCommandOptionsName.set:
                setTimezone(interaction);
                break;

            case TimezoneCommandOptionsName.delete:
                deleteTimezone(interaction);
                break;

            case TimezoneCommandOptionsName.america:
                listAmericanTimezones(interaction);
                break;

            case TimezoneCommandOptionsName.europe:
                listEuropeanTimezones(interaction);
                break;

            case TimezoneCommandOptionsName.asia:
                listAsianTimezones(interaction);
                break;

            case TimezoneCommandOptionsName.other:
                listOtherTimezones(interaction);
                break;
        
            default:
                break;
        }
    }
};