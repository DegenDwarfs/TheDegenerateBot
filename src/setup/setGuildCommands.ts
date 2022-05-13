import { ApplicationCommandPermissionData, Guild } from "discord.js";
import { Command } from "../datamodel/Command";
import { degenDwarfDiscordGuildID } from "../utilities/dotenv";
import { Commands, DegenDwarfCommands } from "../Commands";
import fetch from "node-fetch";
import { buildDiscordAPIPermissionsURL } from "../utilities/discordAPI/buildDiscordAPIURLs";
import { buildDiscordAPIRequest } from "../utilities/discordAPI/buildDiscordAPIRequests";
import { fetchCommandPermissions } from "../utilities/discordAPI/fetchCommandPermissions";

export async function setGuildCommands(guild: Guild, token: string) {
    if (guild.id === degenDwarfDiscordGuildID) {
        guild.commands.set(DegenDwarfCommands);
        setTimeout(function() {
            setGuildCommandPermissions(guild, DegenDwarfCommands, token);
        }, 30 * 1000);
    } else {
        guild.commands.set(Commands);
        setTimeout(function() {
            setGuildCommandPermissions(guild, Commands, token);
        }, 30 * 1000);
    }
}

function mergePermissions(
    remotePermissions: ApplicationCommandPermissionData[], 
    localPermissions: ApplicationCommandPermissionData[]
): ApplicationCommandPermissionData[] {

    const permissions: ApplicationCommandPermissionData[] = remotePermissions;
    for (const permission of localPermissions) {
        const remotePermission = permissions.find(p => p.id === permission.id && p.type === permission.type);
        if (remotePermission === undefined) {
            permissions.push(permission);
        } else {
            remotePermission.permission = permission.permission;
        }
    }
    return permissions;
}

async function setGuildCommandPermissions(guild: Guild, commands: Command[], token: string) {
    const guildCommands = await guild.commands.fetch();
    for (const commandWithPermissions of commands.filter(command => command.defaultPermission !== true)) {
        const guildCommand = guildCommands.find(command => command.name === commandWithPermissions.name);
        if (guildCommand !== undefined) {
            const remoteCommandPermissions: ApplicationCommandPermissionData[] = await fetchCommandPermissions(guild.id, guildCommand.id, token);
            const localCommandPermissions = await commandWithPermissions.permissions(guild);
            const permissions = mergePermissions(remoteCommandPermissions, localCommandPermissions);

            await fetch(
                buildDiscordAPIPermissionsURL(guild.id, guildCommand.id), 
                buildDiscordAPIRequest(token, "PUT", JSON.stringify({ "permissions": permissions }))
            );
        }
    }
}