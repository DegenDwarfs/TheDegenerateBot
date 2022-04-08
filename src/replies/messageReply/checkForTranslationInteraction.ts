import { ButtonInteraction } from "discord.js";
import { TranslationButton } from "../../datamodel/Buttons";
import { keepMessage } from "./keepMessage";
import { noConversionWanted } from "./noConversionWanted";
import { replaceOriginalMessage } from "./replaceOriginalMessage";

export async function checkForTranslationInteraction(interaction: ButtonInteraction) {
    switch (interaction.customId) {
        case TranslationButton.noThanks:
            await noConversionWanted(interaction);
            break;

        case TranslationButton.yesButKeepOriginalMessage:
            await keepMessage(interaction);
            break;

        case TranslationButton.yesAndDeleteOriginalMessage:
            await replaceOriginalMessage(interaction);
            break;
    
        default:
            break;
    }
}