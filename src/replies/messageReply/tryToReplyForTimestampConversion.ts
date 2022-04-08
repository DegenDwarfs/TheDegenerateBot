import { Constants, Message, MessageActionRow, MessageButton } from "discord.js";
import { TranslationButton } from "../../datamodel/Buttons";
import { dateRegEx, timeRegEx } from "../../utilities/dateHandling";
import { timezonesDB } from "../../utilities/kevy";

export async function tryToReplyForTimestampConversion(message: Message) {
    if (message.inGuild() && (timeRegEx.test(message.content) || dateRegEx.test(message.content))) {
        const timezone = await timezonesDB(message.guildId).get(message.author.id);
        if (timezone) {
            const row = new MessageActionRow()
                .addComponents(
                    new MessageButton()
                        .setCustomId(TranslationButton.noThanks)
                        .setLabel(TranslationButton.noThanks)
                        .setStyle(Constants.MessageButtonStyles.PRIMARY),
                    new MessageButton()
                        .setCustomId(TranslationButton.yesButKeepOriginalMessage)
                        .setLabel(TranslationButton.yesButKeepOriginalMessage)
                        .setStyle(Constants.MessageButtonStyles.SECONDARY),
                    new MessageButton()
                        .setCustomId(TranslationButton.yesAndDeleteOriginalMessage)
                        .setLabel(TranslationButton.yesAndDeleteOriginalMessage)
                        .setStyle(Constants.MessageButtonStyles.DANGER),
                );
            message.reply({ content: "Should I convert the times and dates into timestamps for you?", components: [row] });
            return true;
        }
    }
    return false;
}