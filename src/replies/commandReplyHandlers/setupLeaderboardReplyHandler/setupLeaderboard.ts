import { CommandInteraction } from "discord.js";
import { NoTransaktionHashReply } from "../../../replies/commandReplies/setupLeaderboardReplies/NoTransaktionHashReply";
import { SetupCommandNames } from "../../../commands/SetupCommand";
import { NotInGuildReply } from "../../../replies/commandReplies/NotInGuildReply";
import { fetchLeaderboardData } from "./fetchLeaderboardData";
import { LeaderboardSetupInProcessReply } from "../../../replies/commandReplies/setupLeaderboardReplies/LeaderboardSetupInProcessReply";
import { provider } from "../../../utilities/ethers";
import { NoContractAddressReply } from "../../../replies/commandReplies/setupLeaderboardReplies/NoContractAddressReply";
import { contractDB, database, DatabaseKeys } from "../../../utilities/kevy";
import { LeaderboardSetupDoneReply } from "../../../replies/commandReplies/setupLeaderboardReplies/LeaderboardSetupDoneReply";

export async function setupLeaderboard(interaction: CommandInteraction) {
    if (!interaction.inGuild()) return await interaction.reply(NotInGuildReply);

    const tranactionHash = interaction.options.getString(SetupCommandNames.deployTransactionHash);
    if (tranactionHash === null) return await interaction.reply(NoTransaktionHashReply);

    await interaction.reply(LeaderboardSetupInProcessReply);

    const transactionResponse = await provider.getTransaction(tranactionHash);
    const transactionReceipt = await transactionResponse.wait();
    const contractAddress = transactionReceipt.contractAddress;
    if (contractAddress === null) return await interaction.followUp(NoContractAddressReply);

    const blockNumber = transactionReceipt.blockNumber;
    await database(interaction.guildId).set(DatabaseKeys.contractAddress, contractAddress);
    await contractDB(contractAddress).set(DatabaseKeys.blockNumber, blockNumber);
    await contractDB(contractAddress).set(DatabaseKeys.leaderboardIsConfigured, true);

    await fetchLeaderboardData(contractAddress);

    return await interaction.followUp(LeaderboardSetupDoneReply);
}