import { Constants, Guild } from "discord.js";
import { setGuildCommands } from "../setup/setGuildCommands";
import { Event } from "../datamodel/Event";
import { log } from "../utilities/log";
import { fetchAuthToken } from "../utilities/discordAPI/fetchAuthToken";

export const GuildCreateEvent: Event = {
    name: Constants.Events.GUILD_CREATE,
    once: true,
    execute: async(guild: Guild) => {
        log(`Joined new guild: ${guild.name}`);
        const token = await fetchAuthToken();
        setGuildCommands(guild, token);
    }
};