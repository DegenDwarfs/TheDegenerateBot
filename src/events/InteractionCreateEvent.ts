import { BaseCommandInteraction, Constants } from "discord.js";
import { Event } from "../datamodel/Event";
import { DegenDwarfCommands } from "../Commands";

export const InteractionCreateEvent: Event = {
    name: Constants.Events.INTERACTION_CREATE,
    once: false,
    execute: async(interaction: BaseCommandInteraction) => {
        if (!interaction.isCommand()) return;

        const command = DegenDwarfCommands.find(c => c.name === interaction.commandName);
        if (!command) return;
        
        try {
            await command.execute(interaction);
        } catch (error) {
            //sendErrorMessage;
            interaction.reply({ content: "There was an error while executing this command!", ephemeral: true });
        }
    }
};