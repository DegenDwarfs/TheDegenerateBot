import { 
    ApplicationCommandSubCommandData, 
    ApplicationCommandSubGroupData,
    CommandInteraction, 
    Constants, 
    Guild 
} from "discord.js";
import { handleSetupLeaderboardInteraction } from "../replies/leaderboard/handleSetupLeaderboardInteraction";
import { getAdminPermissions } from "../setup/getAdminPermissions";
import { Command } from "../datamodel/Command";
import { handleSetupAdditionalSuggestionFeaturesInteraction, handleSetupPrivateSuggestionChannelInteraction, handleSetupPublicSuggestionChannelInteraction } from "../replies/suggestions/handleSetupSuggestionInteractions";
import { handleSetupMarketplaceInteraction } from "../replies/marketplace/handleSetupMarketplaceInteraction";

export enum SetupCommandNames {
    setup = "setup",
    leaderboard = "leaderboard",
    deployTransactionHash = "transactionhash",


    suggestions = "suggestions",
    privateSuggestions = "private",
    publicSuggestions = "public",
    additionalSuggestionsFeatures = "additions",
    rateLimit = "ratelimit",
    specialUnratedRole = "unlimited",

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

const privateSuggestionsChannelSubCommand: ApplicationCommandSubCommandData = {
    name: SetupCommandNames.privateSuggestions,
    description: "Setup the channel for the not publicly visible administrator suggestion messages.",
    type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND
};

const publicSuggestionsChannelSubCommand: ApplicationCommandSubCommandData = {
    name: SetupCommandNames.publicSuggestions,
    description: "Setup the channel for the publicly visible suggestions messages.",
    type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND
};

const additionalSuggestionsFeaturesSubCommand: ApplicationCommandSubCommandData = {
    name: SetupCommandNames.additionalSuggestionsFeatures,
    description: "Setup the additional configurable parameters.",
    type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND,
    options: [
        {
            name: SetupCommandNames.rateLimit,
            description: "The rate limit you want to apply between suggestions (in minutes).",
            type: Constants.ApplicationCommandOptionTypes.NUMBER
        },
        {
            name: SetupCommandNames.specialUnratedRole,
            description: "A special role which is not rate limited.",
            type: Constants.ApplicationCommandOptionTypes.ROLE
        }
    ]
};

const suggestionsSubCommandGroup: ApplicationCommandSubGroupData = {
    name: SetupCommandNames.suggestions,
    description: "Setup all the functionality around the suggestions feature.",
    type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND_GROUP,
    options: [
        privateSuggestionsChannelSubCommand,
        publicSuggestionsChannelSubCommand,
        additionalSuggestionsFeaturesSubCommand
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
        suggestionsSubCommandGroup,
        marketplaceSubComand
    ],
    permissions: async (guild: Guild) => { return await getAdminPermissions(guild); },
    execute: async (interaction: CommandInteraction) => {
        switch (interaction.options.getSubcommand()) {
            case SetupCommandNames.leaderboard:
                handleSetupLeaderboardInteraction(interaction);
                break;

            case SetupCommandNames.privateSuggestions:
                handleSetupPrivateSuggestionChannelInteraction(interaction);
                break;

            case SetupCommandNames.publicSuggestions:
                handleSetupPublicSuggestionChannelInteraction(interaction);
                break;

            case SetupCommandNames.additionalSuggestionsFeatures:
                handleSetupAdditionalSuggestionFeaturesInteraction(interaction);
                break;
            
            case SetupCommandNames.marketplace:
                handleSetupMarketplaceInteraction(interaction);
                break;

            default:
                break;
        }
    }
};