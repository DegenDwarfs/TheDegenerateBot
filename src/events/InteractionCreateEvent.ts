import { BaseCommandInteraction, Constants } from "discord.js";
import { Event } from "../datamodel/Event";
import { DegenDwarfCommands } from "../Commands";
import { log } from "../utilities/log";
import { Button } from "../datamodel/Button";
import { noConversionWanted } from "../replies/messageReply/noConversionWanted";
import { keepMessage } from "../replies/messageReply/keepMessage";
import { replaceOriginalMessage } from "../replies/messageReply/replaceOriginalMessage";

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
            switch (interaction.customId) {
                case Button.noThanks:
                    await noConversionWanted(interaction);
                    break;

                case Button.yesButKeepOriginalMessage:
                    await keepMessage(interaction);
                    break;

                case Button.yesAndDeleteOriginalMessage:
                    await replaceOriginalMessage(interaction);
                    break;
            
                default:
                    break;
            }
        }
    }
};