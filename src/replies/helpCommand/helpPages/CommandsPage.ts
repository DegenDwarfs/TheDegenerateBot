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

export const CommandsPage: HelpPage = {
    embed: [
        new MessageEmbed()
        .setColor("#000")
        .setTitle("Commands")
        .setDescription("TODO DESCRIPTION")
    ],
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
        if (isAdmin) {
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
                nextButton(HelpButton.features),
                doneButton()
            )
        );
        return buttonRows;
    }
};