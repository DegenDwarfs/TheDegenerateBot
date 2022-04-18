import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../../datamodel/Buttons";
import { HelpPage } from "../../../datamodel/HelpPage";
import { backButton, doneButton, homeButton } from "../../../datamodel/HelpPageButtons";

const mintcontractBalanceDescription = `
Use this command to fetch the current balance of the mint contract.
`;
const multisigBalanceDescription = `
Use this command to fetch the current balance of the multisig.
`;

export const BalancePage: HelpPage = {
    embed: () => {
        return [
            new MessageEmbed()
            .setColor("#AA0000")
            .setTitle("Mintcontract balance")
            .setDescription(mintcontractBalanceDescription)
            .addField("Syntax", "/balance mintcontract")
            .addField("Permissions", "Users with admin rights and the guild owner."),
            new MessageEmbed()
            .setColor("#AA0000")
            .setTitle("Multisig balance")
            .setDescription(multisigBalanceDescription)
            .addField("Syntax", "/balance multisig")
            .addField("Permissions", "Users with admin rights and the guild owner.")
        ];
    },
    buttonRows: () => {
        return [
            new MessageActionRow()
            .addComponents(
                backButton(HelpButton.secretCommands),
                homeButton(HelpButton.secretHome),
                doneButton()
            )
        ];
    }
};