import Keyv from "keyv";

export enum DatabaseKeys {
    keywords = "keywords"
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