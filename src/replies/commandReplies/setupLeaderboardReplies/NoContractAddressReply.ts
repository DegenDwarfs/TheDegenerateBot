import { InteractionReplyOptions } from "discord.js";

export const NoContractAddressReply: InteractionReplyOptions = {
    content: "No contract address found for the transaction. Setup stopped.",
    ephemeral: true
};