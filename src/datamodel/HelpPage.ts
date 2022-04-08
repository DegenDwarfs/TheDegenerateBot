import { MessageActionRow, MessageEmbed } from "discord.js";

export interface HelpPage {
    embed: MessageEmbed[],
    buttonRows: (isAdmin: boolean, isInDwarfGuild: boolean) => MessageActionRow[]
}