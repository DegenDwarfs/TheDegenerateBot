import { InteractionReplyOptions } from "discord.js";

export const LeaderboardNotReadyReply: InteractionReplyOptions = { 
    content: "The leaderboard is not yet ready, please try again later.", 
    ephemeral: true,
    embeds: [],
    components: []
};

export const NoLeaderboardConfiguredReply: InteractionReplyOptions = {
    content: "The leaderboard is not configured.",
    ephemeral: true,
    embeds: [],
    components: []
};

export const EmptyLeaderboardReply: InteractionReplyOptions = {
    content: "There is not data to display.",
    ephemeral: true,
    embeds: [],
    components: []
};

export const LeaderboardSetupDoneReply: InteractionReplyOptions = {
    content: "The leaderboard is all set up.",
    ephemeral: true,
    embeds: [],
    components: []
};

export const LeaderboardSetupInvalidTransactionHashReply: InteractionReplyOptions = {
    content: "The given transaction hash is invalid.",
    ephemeral: true,
    embeds: [],
    components: []
};

export const LeaderboardSetupInProcessReply: InteractionReplyOptions = {
    content: "Your interaction was received. The leaderboard setup started. This will likely take some time.",
    ephemeral: true,
    embeds: [],
    components: []
};

export const NoContractAddressReply: InteractionReplyOptions = {
    content: "No contract address found for the transaction. Setup stopped.",
    ephemeral: true,
    embeds: [],
    components: []
};

export const NoTransactionHashReply: InteractionReplyOptions = {
    content: "Please provide a non-empty transaction hash.",
    ephemeral: true,
    embeds: [],
    components: []
};

export const UnableToFetchABIReply: InteractionReplyOptions = {
    content: "Unable to fetch the ABI for the given contract. Setup process stoped.",
    ephemeral: true,
    embeds: [],
    components: []
};

export const UnableToBuildLeaderboardReply: InteractionReplyOptions = {
    content: "Unable to build the leaderboard reply.",
    ephemeral: true,
    embeds: [],
    components: []
};