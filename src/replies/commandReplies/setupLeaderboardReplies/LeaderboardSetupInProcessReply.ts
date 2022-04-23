import { InteractionReplyOptions } from "discord.js";

export const LeaderboardSetupInProcessReply: InteractionReplyOptions = {
    content: "Your interaction was received. The leaderboard setup started. This will likely take some time.",
    ephemeral: true
};