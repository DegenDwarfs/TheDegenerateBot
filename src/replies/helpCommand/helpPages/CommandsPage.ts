import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../../datamodel/Buttons";
import { HelpPage } from "../../../datamodel/HelpPage";
import { 
    balanceButton, 
    doneButton, 
    dwarfButton, 
    gasButton, 
    homeButton, 
    nextButton, 
    reactionButton, 
    timestampButton, 
    timezoneButton 
} from "./HelpPageButtons";

const normaldescription = `
**Timezone**
Use this command to configure a timezone to be utilized in the automatic time and date conversion.

**Timestamp**
Use this command to generate yourself a discord timestamp, dependent on the time, date and/or timezone you provide.

**Gas**
Use this command to display the current gas prices.
`;

const dwarfDescrption = `
These Commands are Dwarf-Guild only, identifiable via the <:ddshield:939336140694122598> emoji.

**Dwarf**
Use this command to utilize the Degen Dwarf ecosystem.
`;

const adminDescription = `
These Commands are Admin-only, identifable via the ❗ emoji.

**Reaction**
Use this command to configure keywords the bot should react to with emojis.
`;

const dwarfAdminDescription = `
**Balance**
Use this command to fetch Degen Dwarf related balances.
`;

export const CommandsPage: HelpPage = {
    embed: (isAdmin: boolean, isInDwarfGuild: boolean) => {
        const embeds: MessageEmbed[] = [
            new MessageEmbed()
            .setColor("#000")
            .setTitle("Common Commands")
            .setDescription(normaldescription)
        ];
        if (isInDwarfGuild) {
            embeds.push(
                new MessageEmbed()
                .setColor("#0000AA")
                .setTitle("Dwarf Commands")
                .setDescription(dwarfDescrption)
            );
        }
        if (isAdmin) {
            embeds.push(
                new MessageEmbed()
                .setColor("#AA0000")
                .setTitle("Admin Commands")
                .setDescription(isInDwarfGuild ? adminDescription + dwarfAdminDescription : adminDescription)
            );
        }
        return embeds;
    },
    buttonRows: (isAdmin: boolean, isInDwarfGuild: boolean) => {
        const buttonRows: MessageActionRow[] = [
            new MessageActionRow()
            .addComponents(
                timezoneButton(),
                timestampButton(),
                gasButton()
            )
        ];
        if (isInDwarfGuild) {
            buttonRows.push(
                new MessageActionRow()
                .addComponents(
                    dwarfButton()
                )
            );
        }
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
                    balanceButton(),
                    reactionButton()
                )
            );
        }
        buttonRows.push(
            new MessageActionRow()
            .addComponents(
                homeButton(),
                doneButton()
            )
        );
        return buttonRows;
    }
};