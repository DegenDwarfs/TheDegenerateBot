import { CommandInteraction } from "discord.js";
import { NotInGuildReply } from "../replies/NotInGuildReply";
import { database, DatabaseKeys } from "../utilities/kevy";
import { Command } from "../datamodel/Command";
import { makeLeaderboardReply } from "../replies/leaderboard/makeLeaderboardReply";

export enum SetupCommandNames {
    leaderboard = "leaderboard",
}

export const LeaderboardCommand: Command = {
    name: SetupCommandNames.leaderboard,
    description: "Show the leaderboard.",
    defaultPermission: true,
    permissions: async () => { return []; },
    execute: async (interaction: CommandInteraction) => {
        if (!interaction.inGuild()) return await interaction.reply(NotInGuildReply);

        const contractAddress = await database(interaction.guildId).get(DatabaseKeys.contractAddress) as string;
        const reply = await makeLeaderboardReply(contractAddress, 0, 10);
        return await interaction.reply(reply);
    }
};