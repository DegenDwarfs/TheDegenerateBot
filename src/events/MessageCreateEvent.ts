import { Constants, Message } from "discord.js";
import { tryToReplyForTimestampConversion } from "../replies/messageReply/tryToReplyForTimestampConversion";
import { Event } from "../datamodel/Event";

export const MessageCreateEvent: Event = {
    name: Constants.Events.MESSAGE_CREATE,
    once: false,
    execute: async(message: Message) => {
		if (message.author.bot === true) return;

		const didReply = await tryToReplyForTimestampConversion(message);
		if (didReply) return;

        // const didReplaceMessage = await addTimestampsToMessage(message);
		// if (didReplaceMessage) {
		// 	return;
		// }

		// await reactToMessage(message);
    }
};