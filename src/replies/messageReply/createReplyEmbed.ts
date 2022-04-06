import { time, TimestampStyles } from "@discordjs/builders";
import { parseFromTimeZone } from "date-fns-timezone";
import { Message, MessageEmbed } from "discord.js";
import { dateAndTimeRegEx, dateRegEx, timeRegEx } from "../../utilities/dateHandling";
import { timezonesDB } from "../../utilities/kevy";

export async function createReplyEmbed(message: Message): Promise<MessageEmbed> {
    if (!message.inGuild()) throw new Error("Unable to create reply embed, the message was not inGuild()");
    const timezone = await timezonesDB(message.guildId).get(message.author.id);
    if (timezone) {
        let description: string = message.content;
        while (dateAndTimeRegEx.test(description)) {
            description = description.replace(
                dateAndTimeRegEx,
                (match) => time(parseFromTimeZone(match, "D.M.YYYY H:m", { timeZone: timezone })),
            );
        }
        while (dateRegEx.test(description)) {
            const date = new Date();
            description = description.replace(
                dateRegEx,
                (match) => time(
                    parseFromTimeZone(
                        `${match} ${date.getHours()}:${date.getMinutes()}`,
                        "D.M.YYYY H:m",
                        { timeZone: timezone },
                    ),
                    TimestampStyles.LongDate,
                ),
            );
        }
        while (timeRegEx.test(description)) {
            const date = new Date();
            description = description.replace(
                timeRegEx, (match) => time(
                    parseFromTimeZone(
                        `${date.getDate()}.${date.getMonth() + 1}.${date.getFullYear()} ${match}`,
                        "D.M.YYYY H:m",
                        { timeZone: timezone },
                    ), TimestampStyles.ShortTime,
                ),
            );
        }
        return new MessageEmbed()
		.setColor(message.author.accentColor ? message.author.accentColor : "RANDOM")
		.setTitle("Added timestamps to the following message:")
		.setAuthor({ name: message.author.username, iconURL: message.author.displayAvatarURL({ dynamic: true }) })
		.setDescription(description);
    }  else {
        return new MessageEmbed()
        .setColor("#CC0000")
        .setTitle("Something is wrong with your timezone, here is the original message:")
        .setDescription(message.content);
    }
}