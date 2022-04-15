import { MessageActionRow, MessageEmbed } from "discord.js";

export interface HelpPage {
    embed:  (isAdmin: boolean, isInDwarfGuild: boolean) => MessageEmbed[],
    buttonRows: (isAdmin: boolean, isInDwarfGuild: boolean) => MessageActionRow[]
}