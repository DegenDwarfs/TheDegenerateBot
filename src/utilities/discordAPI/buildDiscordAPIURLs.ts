import { clientId } from "../dotenv";

const apiURL = "https://discord.com/api/v9";

export function buildDiscordAPICommandURL(guildID: string, commandID?: string): string {
    const url = `${apiURL}/applications/${clientId}/guilds/${guildID}/commands`;
    if (commandID !== undefined) {
        return url + `/${commandID}`;
    }
    return url;
}

export function buildDiscordAPIPermissionsURL(guildID: string, commandID: string): string {
    return `${buildDiscordAPICommandURL(guildID, commandID)}/permissions`;
}

export function buildDiscordAPIOAuthURL(): string {
    return `${apiURL}/oauth2/token`;
}