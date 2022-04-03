import { Constants, Message } from "discord.js";
import { Event } from "../datamodel/Event";

export const MessageCreateEvent: Event = {
    name: Constants.Events.MESSAGE_CREATE,
    once: false,
    execute: async(message: Message) => {
		if (message.author.bot === true) {
			return;
		}

        // const didReplaceMessage = await addTimestampsToMessage(message);
		// if (didReplaceMessage) {
		// 	return;
		// }

		// await reactToMessage(message);
    }
};