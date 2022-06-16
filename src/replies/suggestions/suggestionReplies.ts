import { InteractionReplyOptions } from "discord.js";

export const SuggestionSuccessfulReceived: InteractionReplyOptions = { 
    content: "Your suggestion was sucessfully received.", 
    ephemeral: true
};

export const SuggestionsNotConfigured: InteractionReplyOptions = { 
    content: "The suggestion feature is not yet configured. Please contact an administrator about it.", 
    ephemeral: true
};

export const SuggestionsWronglyConfigured: InteractionReplyOptions = { 
    content: "Something is wrong with the configuration of the suggestions feature. Please contact an administrator about it.", 
    ephemeral: true
};

export const NoSuggestionContentProvided: InteractionReplyOptions = {
    content: "Please provide non-empty content for your suggestion.",
    ephemeral: true
};