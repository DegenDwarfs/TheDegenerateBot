import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../datamodel/Buttons";
import { HelpPage } from "../../datamodel/HelpPage";
import { 
    balanceButton, 
    doneButton, 
    homeButton, 
    reactionButton, 
} from "../../datamodel/HelpPageButtons";

const adminDescription = `
These Commands are Admin-only, identifable via the ❗ emoji.

**Reaction**
Use this command to configure keywords the bot should react to with emojis.
`;

const dwarfAdminDescription = `
**Balance**
Use this command to fetch Degen Dwarf related balances.
`;

export const SecretCommandsPage: HelpPage = {
    embed: (isAdmin: boolean, isInDwarfGuild: boolean) => {
        return [
            new MessageEmbed()
                .setColor("#AA0000")
                .setTitle("Admin Commands")
                .setDescription(isInDwarfGuild ? adminDescription + dwarfAdminDescription : adminDescription)
        ];
    },
    buttonRows: (isAdmin: boolean, isInDwarfGuild: boolean) => {
        const buttonRows: MessageActionRow[] = [];
        if (isAdmin && isInDwarfGuild) {
            buttonRows.push(
                new MessageActionRow()
                .addComponents(
                    balanceButton(),
                    reactionButton()
                )
            );
        } else if (isAdmin) {
            buttonRows.push(
                new MessageActionRow()
                .addComponents(
                    reactionButton()
                )
            );
        }
        buttonRows.push(
            new MessageActionRow()
            .addComponents(
                homeButton(HelpButton.secretHome),
                doneButton()
            )
        );
        return buttonRows;
    }
};