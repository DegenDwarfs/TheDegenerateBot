import { BaseCommandInteraction, Constants } from "discord.js";
import { Event } from "../datamodel/Event";
import { DegenDwarfCommands } from "../Commands";
import { log } from "../utilities/log";
import { checkForTranslationInteraction } from "../replies/messageReply/checkForTranslationInteraction";
import { checkForHelpInteraction } from "../replies/helpCommand/checkForHelpInteraction";
import { handleLeaderboardInteraction } from "../replies/leaderboard/handleLeaderboardInteraction";
import { handleSuggestionModal } from "../replies/suggestions/handleSuggestionModal";
import { SuggestionInteractionIDs } from "../replies/suggestions/handleSuggestionInteraction";
import { handleSuggestionButtonInteraction } from "../replies/suggestions/handleSuggestionButtonInteraction";

export const InteractionCreateEvent: Event = {
    name: Constants.Events.INTERACTION_CREATE,
    once: false,
    execute: async(interaction: BaseCommandInteraction) => {
        if (interaction.isCommand()) {
            const command = DegenDwarfCommands.find(c => c.name === interaction.commandName);
            if (!command) return;
            try {
                await command.execute(interaction);
            } catch (error) {
                if (!(error instanceof Error)) { throw error; }
                log(error.message);
                interaction.reply({ content: "There was an error while executing this command!", ephemeral: true });
            }
        } else if (interaction.isButton()) {
            checkForTranslationInteraction(interaction);
            checkForHelpInteraction(interaction);
            handleLeaderboardInteraction(interaction);
            handleSuggestionButtonInteraction(interaction);
        } else if (interaction.isModalSubmit()) {
            switch (interaction.customId) {
                case SuggestionInteractionIDs.id:
                    handleSuggestionModal(interaction);
                    break;

                default:
                    break;
            }
        }
    }
};