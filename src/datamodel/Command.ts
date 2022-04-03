import {  
    ApplicationCommandPermissionData, 
    BaseCommandInteraction, 
    ChatInputApplicationCommandData,
    Guild 
} from "discord.js";

export interface Command extends ChatInputApplicationCommandData {
    permissions: (guild: Guild) => ApplicationCommandPermissionData[]
    execute: (interaction: BaseCommandInteraction) => void
}