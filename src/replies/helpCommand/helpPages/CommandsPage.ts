import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpPage } from "../../../datamodel/HelpPage";
import { 
    doneButton, 
    dwarfButton, 
    gasButton, 
    homeButton, 
    leaderboardButton, 
    suggestionButton, 
    timestampButton, 
    timezoneButton 
} from "../../../datamodel/HelpPageButtons";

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
        return embeds;
    },
    buttonRows: (isAdmin: boolean, isInDwarfGuild: boolean) => {
        const buttonRows: MessageActionRow[] = [
            new MessageActionRow()
            .addComponents(
                timezoneButton(),
                timestampButton(),
                gasButton(),
                leaderboardButton(),
                suggestionButton()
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