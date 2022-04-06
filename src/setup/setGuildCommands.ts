import { Guild } from "discord.js";
import { Command } from "../datamodel/Command";
import { degenDwarfDiscordGuildID } from "../utilities/dotenv";
import { Commands, DegenDwarfCommands } from "../Commands";

export async function setGuildCommands(guild: Guild) {
    if (guild.id === degenDwarfDiscordGuildID) {
        guild.commands.set(DegenDwarfCommands);
        setTimeout(function() {
            setGuildCommandPermissions(guild, DegenDwarfCommands);
        }, 30 * 1000);
    } else {
        guild.commands.set(Commands);
        setTimeout(function() {
            setGuildCommandPermissions(guild, Commands);
        }, 30 * 1000);
    }
}

async function setGuildCommandPermissions(guild: Guild, commands: Command[]) {
    const guildCommands = await guild.commands.fetch();
    for (const commandWithPermissions of commands.filter(command => command.defaultPermission !== true)) {
        const guildCommand = guildCommands.find(command => command.name === commandWithPermissions.name);
        if (guildCommand !== undefined) {
            // if (!guild.client.application) return;
            // const guildCommandPermissions = await guild.commands.permissions.fetch({ command: guildCommand.id });
            // if (guildCommandPermissions === undefined || guildCommandPermissions.length === 0) {
                const permissions = await commandWithPermissions.permissions(guild);
                guild.commands.permissions.set({
                    command: guildCommand.id,
                    permissions: permissions
                });
            // }
        }
    }
}