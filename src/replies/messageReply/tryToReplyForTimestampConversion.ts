import { Constants, Message, MessageActionRow, MessageButton } from "discord.js";
import { Button } from "../../datamodel/Button";
import { dateRegEx, timeRegEx } from "../../utilities/dateHandling";
import { timezonesDB } from "../../utilities/kevy";

export async function tryToReplyForTimestampConversion(message: Message) {
    if (message.inGuild() && (timeRegEx.test(message.content) || dateRegEx.test(message.content))) {
        const timezone = await timezonesDB(message.guildId).get(message.author.id);
        if (timezone) {
            const row = new MessageActionRow()
                .addComponents(
                    new MessageButton()
                        .setCustomId(Button.noThanks)
                        .setLabel(Button.noThanks)
                        .setStyle(Constants.MessageButtonStyles.PRIMARY),
                    new MessageButton()
                        .setCustomId(Button.yesButKeepOriginalMessage)
                        .setLabel(Button.yesButKeepOriginalMessage)
                        .setStyle(Constants.MessageButtonStyles.SECONDARY),
                    new MessageButton()
                        .setCustomId(Button.yesAndDeleteOriginalMessage)
                        .setLabel(Button.yesAndDeleteOriginalMessage)
                        .setStyle(Constants.MessageButtonStyles.DANGER),
                );
            message.reply({ content: "Should I convert the times and dates into timestamps for you?", components: [row] });
            return true;
        }
    }
    return false;
}