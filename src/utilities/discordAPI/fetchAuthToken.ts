import { OAuthResult } from "src/datamodel/OAuthResult";
import fetch from "node-fetch";
import { buildDiscordAPIOAuthURL } from "./buildDiscordAPIURLs";
import { buildDiscordAPIOAuthRequest } from "./buildDiscordAPIRequests";

export async function fetchAuthToken(): Promise<string> {
    const response = await fetch(buildDiscordAPIOAuthURL(), buildDiscordAPIOAuthRequest());
    
    if (response.status !== 200) {
        throw new Error("Unable to fetch auth token.");
    }

    const jsonRespone: OAuthResult = await response.json();
    return jsonRespone.access_token;
}