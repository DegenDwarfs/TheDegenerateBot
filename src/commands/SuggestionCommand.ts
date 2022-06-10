import { CommandInteraction } from "discord.js";
import { Command } from "../datamodel/Command";
import { handleSuggestionInteraction } from "../replies/suggestions/handleSuggestionInteraction";

enum SuggestionCommandNames {
    suggestion = "suggestion",
}

export const SuggestionCommand: Command = {
    name: SuggestionCommandNames.suggestion,
    description: "Make a suggestion.",
    defaultPermission: true,
    permissions: async () => { return []; },
    execute: async (interaction: CommandInteraction) => {
        handleSuggestionInteraction(interaction);
    }
};