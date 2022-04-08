import { Constants, Message } from "discord.js";
import { tryToReplyForTimestampConversion } from "../replies/messageReply/tryToReplyForTimestampConversion";
import { Event } from "../datamodel/Event";
import { reactToMessage } from "../replies/reactionCommand/reactToMessage";

export const MessageCreateEvent: Event = {
    name: Constants.Events.MESSAGE_CREATE,
    once: false,
    execute: async(message: Message) => {
      if (message.author.bot === true) return;

      const didReply = await tryToReplyForTimestampConversion(message);
      if (didReply) return;
      reactToMessage(message);
    }
};