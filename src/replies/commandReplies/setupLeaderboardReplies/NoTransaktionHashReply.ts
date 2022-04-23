import { InteractionReplyOptions } from "discord.js";

export const NoTransaktionHashReply: InteractionReplyOptions = {
    content: "Please provide a non-empty transaction hash.",
    ephemeral: true
};