import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpPage } from "../../../datamodel/HelpPage";
import { commandsButton, doneButton, featuresButton } from "./HelpPageButtons";

export const MainPage: HelpPage = {
    embed: [
        new MessageEmbed()
        .setColor("#000")
        .setTitle("Help")
        .setDescription("TODO DESCRIPTION")
    ],
    buttonRows: (isAdmin: boolean, isInDwarfGuild: boolean) => {
        return [
            new MessageActionRow()
            .addComponents(
                commandsButton(),
                featuresButton()
            ),
            new MessageActionRow()
            .addComponents(
                doneButton()
            )
        ];
    }
};