import { ApplicationCommandPermissionData } from "discord.js";
import fetch, { Response } from "node-fetch";
import { clientId } from "../dotenv";
import { buildDiscordAPIRequest } from "./buildDiscordAPIRequests";
import { buildDiscordAPIPermissionsURL } from "./buildDiscordAPIURLs";

interface PermissionResponse {
    id: string,
    application_id: string,
    guild_id: string,
    permissions: ApplicationCommandPermissionData[]
}

export async function fetchCommandPermissions(
    guildID: string, 
    commandID: string, 
    token: string
): Promise<ApplicationCommandPermissionData[]> {
    
    const permissionResponse: Response = await fetch(
        buildDiscordAPIPermissionsURL(guildID, commandID),
        buildDiscordAPIRequest(token, "GET")
    );

    if (permissionResponse.status === 200) {
        const jsonPermissionResponse: PermissionResponse = await permissionResponse.json();
        if (jsonPermissionResponse.application_id === clientId && jsonPermissionResponse.guild_id === guildID) {
            return jsonPermissionResponse.permissions;
        }
    }
    return [];
}