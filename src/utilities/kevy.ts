import Keyv from "keyv";

export function timezonesDB(guildID: string): Keyv {
    return new Keyv("sqlite://database.sqlite", { namespace: `${guildID}-timezonesDB` });
}