import { ApplicationCommandSubCommandData, CommandInteraction, Constants, Guild } from "discord.js";
import { setupLeaderboard } from "../replies/setupCommand/setupLeaderboard";
import { getAdminPermissions } from "../setup/getAdminPermissions";
import { Command } from "../datamodel/Command";

export enum SetupCommandNames {
    setup = "setup",
    leaderboard = "leaderboard",
    contractAddress = "contractaddress",
    transferTopic = "transfertopic",
    deploymentBlock = "deploymentblock",
}

const leaderboardSubCommand: ApplicationCommandSubCommandData = {
    name: SetupCommandNames.leaderboard,
    description: "Setup the leaderboard.",
    type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND,
    options: [
        {
            name: SetupCommandNames.contractAddress,
            description: "The mint contract address you want to setup the leaderboard for.",
            type: Constants.ApplicationCommandOptionTypes.STRING,
            required: true,
        }, 
        {
            name: SetupCommandNames.transferTopic,
            description: "The transfer event topic identifier.",
            type: Constants.ApplicationCommandOptionTypes.STRING,
            required: true,
        },
        {
            name: SetupCommandNames.deploymentBlock,
            description: "The number of the block where your contract was deployed with.",
            type: Constants.ApplicationCommandOptionTypes.INTEGER,
            required: true
        }
    ]
};

export const SetupCommand: Command = {
    name: SetupCommandNames.setup,
    description: "Setup the bot and it's functionalities.",
    defaultPermission: false,
    options: [
        leaderboardSubCommand
    ],
    permissions: async (guild: Guild) => { return await getAdminPermissions(guild); },
    execute: async (interaction: CommandInteraction) => {
        switch (interaction.options.getSubcommand()) {
            case SetupCommandNames.leaderboard:
                setupLeaderboard(interaction);
                break;

            default:
                break;
        }
    }
};