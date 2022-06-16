import Keyv from "keyv";

export enum DatabaseKeys {
    keywords = "keywords",
    contractAddress = "contractAddress",
    blockNumber = "blockNumber",
    leaderboardIsConfigured = "leaderboardIsConfigured",
    leaderboardIsNotReady = "leaderboardIsNotReady",
    leaderboard = "leaderboard",
    abi = "abi",
    totalSupply = "totalSupply",
    marketplaceChannel = "marketplaceChannel",
}

export enum SuggestionsDatabaseKeys {
    suggestions = "suggestions",
    publicSuggestionsChannelID = "publicSuggestionsChannelID",
    privateSuggestionsChannelID = "privateSuggestionsChannelID",
    ratelimit = "ratelimit",
    specialUnratedRole = "specialUnratedRole",
}

export function timezonesDB(guildID: string): Keyv {
    return new Keyv("sqlite://database/database.sqlite", { namespace: `${guildID}-timezonesDB` });
}

export function reactionsDB(guildID: string): Keyv {
    return new Keyv("sqlite://database/database.sqlite", { namespace: `${guildID}-reactionsDB` });
}

export function database(guildID: string): Keyv {
    return new Keyv("sqlite://database/database.sqlite", { namespace: `${guildID}-database` });
}

export function contractDB(contractAddress: string): Keyv {
    return new Keyv("sqlite://database/database.sqlite", { namespace: `${contractAddress}-contractDB` });
}

export function suggestionsDB(guildID: string): Keyv {
    return new Keyv("sqlite://database/database.sqlite", { namespace: `${guildID}-suggestionsDB` });
}