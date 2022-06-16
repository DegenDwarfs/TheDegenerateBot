import { ApplicationCommandSubCommandData, CommandInteraction, Constants, Guild } from "discord.js";
import { handleSetupLeaderboardInteraction } from "../replies/leaderboard/handleSetupLeaderboardInteraction";
import { getAdminPermissions } from "../setup/getAdminPermissions";
import { Command } from "../datamodel/Command";
import { handleSetupMarketplaceInteraction } from "../replies/marketplace/handleSetupMarketplaceInteraction";

export enum SetupCommandNames {
    setup = "setup",
    leaderboard = "leaderboard",
    deployTransactionHash = "transactionhash",
    marketplace = "marketplace",
}

const leaderboardSubCommand: ApplicationCommandSubCommandData = {
    name: SetupCommandNames.leaderboard,
    description: "Setup the leaderboard.",
    type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND,
    options: [
        {
            name: SetupCommandNames.deployTransactionHash,
            description: "The transaction hash of your contract deployment.",
            type: Constants.ApplicationCommandOptionTypes.STRING,
            required: true,
        }
    ]
};

const marketplaceSubComand: ApplicationCommandSubCommandData = {
    name: SetupCommandNames.marketplace,
    description: "Setup the marketplace.",
    type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND
};

export const SetupCommand: Command = {
    name: SetupCommandNames.setup,
    description: "Setup the bot and it's functionalities.",
    defaultPermission: false,
    options: [
        leaderboardSubCommand,
        marketplaceSubComand
    ],
    permissions: async (guild: Guild) => { return await getAdminPermissions(guild); },
    execute: async (interaction: CommandInteraction) => {
        switch (interaction.options.getSubcommand()) {
            case SetupCommandNames.leaderboard:
                handleSetupLeaderboardInteraction(interaction);
                break;

            case SetupCommandNames.marketplace:
                handleSetupMarketplaceInteraction(interaction);
                break;

            default:
                break;
        }
    }
};