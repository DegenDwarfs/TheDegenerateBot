import { CommandInteraction } from "discord.js";
import { provider } from "../../utilities/ethers";
import { database, DatabaseKeys } from "../../utilities/kevy";
import { SetupCommandNames } from "../../commands/SetupCommand";
import { fetchLeaderboardData } from "../../replies/setupCommand/fetchLeaderboardData";

export async function setupLeaderboard(interaction: CommandInteraction) {
    if (!interaction.inGuild()) return;
    const contractAddress = interaction.options.getString(SetupCommandNames.contractAddress);
    if (contractAddress === null) return interaction.reply({ 
        ephemeral: true, 
        content: "Please provide a non-empty contract address."
    });
    const transferTopic = interaction.options.getString(SetupCommandNames.transferTopic);
    if (transferTopic === null) return interaction.reply({ 
        ephemeral: true, 
        content: "Please provide a non-empty transfer topic."
    });
    const deploymentBlock = interaction.options.getInteger(SetupCommandNames.deploymentBlock);
    if (deploymentBlock === null) return interaction.reply({ 
        ephemeral: true, 
        content: "Please provide a non-empty deployment block number."
    });
    const isInvalidContract = await provider.getCode(contractAddress) === "0x";
    if (isInvalidContract) return interaction.reply({ 
        ephemeral: true, 
        content: `Please provide an address of a deployed contract. ${contractAddress} is invalid.`
    });

    await database(interaction.guildId).set(DatabaseKeys.contractAddress, contractAddress);
    await database(interaction.guildId).set(DatabaseKeys.topicId, transferTopic);
    await database(interaction.guildId).set(DatabaseKeys.blockNumber, deploymentBlock);
    await database(contractAddress).set(contractAddress, interaction.guildId);
    await database(interaction.guildId).set(DatabaseKeys.leaderboardIsConfigured, true);
    fetchLeaderboardData(interaction.guildId);
    return interaction.reply({
        ephemeral: true,
        content: "Setup done, started fetching leaderboard data."
    });
}