import { CommandInteraction } from "discord.js";
import { SetupCommandNames } from "../../commands/SetupCommand";
import { NotInGuildReply } from "../NotInGuildReply";
import { fetchLeaderboardData } from "./fetchLeaderboardData";
import { provider } from "../../utilities/ethers";
import { contractDB, database, DatabaseKeys } from "../../utilities/kevy";
import { fetchABI } from "../../utilities/etherscan/fetchABI";
import { 
    NoTransactionHashReply, 
    LeaderboardSetupInProcessReply,
    NoContractAddressReply,
    UnableToFetchABIReply,
    LeaderboardSetupDoneReply,
    LeaderboardSetupInvalidTransactionHashReply
} from "./leaderboardReplies";
import { BigNumber, Contract } from "ethers";


export const transactionHashRegEx = new RegExp("0x[0-0a-zA-Z]{64}");

export async function handleSetupLeaderboardInteraction(interaction: CommandInteraction) {
    if (!interaction.inGuild()) return await interaction.reply(NotInGuildReply);

    const tranactionHash = interaction.options.getString(SetupCommandNames.deployTransactionHash);
    if (tranactionHash === null) return await interaction.reply(NoTransactionHashReply);

    if (!transactionHashRegEx.test(tranactionHash)) return await interaction.reply(LeaderboardSetupInvalidTransactionHashReply);

    await interaction.reply(LeaderboardSetupInProcessReply);

    const transactionResponse = await provider.getTransaction(tranactionHash);
    const transactionReceipt = await transactionResponse.wait();
    const contractAddress = transactionReceipt.contractAddress;
    if (contractAddress === null) return await interaction.followUp(NoContractAddressReply);

    try {
        const abi = await fetchABI(contractAddress);
        await contractDB(contractAddress).set(DatabaseKeys.abi, abi);

        const contract = new Contract(contractAddress, abi, provider);
        const totalSupply = await contract.totalSupply() as BigNumber;
        await contractDB(contractAddress).set(DatabaseKeys.totalSupply, totalSupply.toNumber());
    } catch {
        return await interaction.followUp(UnableToFetchABIReply);
    }

    const blockNumber = transactionReceipt.blockNumber;
    await database(interaction.guildId).set(DatabaseKeys.contractAddress, contractAddress);
    await contractDB(contractAddress).set(DatabaseKeys.blockNumber, blockNumber);
    await contractDB(contractAddress).set(DatabaseKeys.leaderboardIsConfigured, true);

    await fetchLeaderboardData(contractAddress);

    return await interaction.followUp(LeaderboardSetupDoneReply);
}