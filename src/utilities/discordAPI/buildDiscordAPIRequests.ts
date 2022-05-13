import { RequestInit } from "node-fetch";
import { clientId, clientSecret } from "../dotenv";

export function buildDiscordAPIOAuthRequest(): RequestInit {
    const formData: string[] = [
        `${encodeURIComponent("grant_type")}=${encodeURIComponent("client_credentials")}`,
        `${encodeURIComponent("scope")}=${encodeURIComponent("applications.commands.update")}`,
        `${encodeURIComponent("client_id")}=${encodeURIComponent(clientId)}`,
        `${encodeURIComponent("client_secret")}=${encodeURIComponent(clientSecret)}`
    ];

    return {
        method: "POST",
        body: formData.join("&"),
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        }
    };
}

export function buildDiscordAPIRequest(authToken: string, method: string, body?: string): RequestInit {
    const requestInit: RequestInit = {
        method: method,
        headers: {
            Authorization: `Bearer ${authToken}`,
            Accept: "application/json",
            "Content-Type": "application/json"
        }
    };
    if (body !== undefined) {
        requestInit.body = body;
    }
    return requestInit;
}