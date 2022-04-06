import { ApplicationCommandSubCommandData, CommandInteraction, Constants, Guild } from "discord.js";
import { Command } from "src/datamodel/Command";
import { getBalanceReply } from "../replies/balanceCommand/getBalanceReply";
import { getAdminPermissions } from "../setup/getAdminPermissions";
import { Address } from "../utilities/etherscan/fetchBalance";

enum BalanceCommandOptionNames {
    mintContract = "mintcontract",
    multiSig = "multisig"
}

const mintContractBalanceSubcommand: ApplicationCommandSubCommandData = {
    name: BalanceCommandOptionNames.mintContract,
    description: "Shows the balance of the mint contract.",
    type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND
};

const multisigBalanceSubcommand: ApplicationCommandSubCommandData = {
    name: BalanceCommandOptionNames.multiSig,
    description: "Shows the balance of the multisig wallet.",
    type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND
};

export const BalanceCommand: Command = {
    name: "balance",
    description: "Returns ETH balance of the selected address.",
    defaultPermission: false,
    options: [
        mintContractBalanceSubcommand,
        multisigBalanceSubcommand
    ],
    permissions: async (guild: Guild) => { return await getAdminPermissions(guild); },
    execute: async (interaction: CommandInteraction) => {
        switch (interaction.options.getSubcommand()) {
            case BalanceCommandOptionNames.mintContract:
                getBalanceReply(interaction, "Degen Dwarf Mint Contract", Address.mintContract);
                break;
        
            case BalanceCommandOptionNames.multiSig:
                getBalanceReply(interaction, "Degen Dwarf Multisig Wallet", Address.multiSig);
                break;
            default:
                break;
        }
    }
};