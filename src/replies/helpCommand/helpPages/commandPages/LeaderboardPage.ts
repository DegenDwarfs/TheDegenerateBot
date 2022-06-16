import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../../../datamodel/Buttons";
import { HelpPage } from "../../../../datamodel/HelpPage";
import { backButton, doneButton, homeButton } from "../../../../datamodel/HelpPageButtons";

const description = `
Use this command to display the current leaderboard in regards to Dwarfs held per wallet address.
The visible list is ranked after quantity per wallet, which is also displayed percentage wise.
You can display 10, 20, 50 or even 100 entries at once, but consider, that the higher counting options will not show full addresses due to character limitations.
You can navigate the list via the four buttons at the bottom of the message. The arrows will each display the next set of addresses.
If you want to watch one of the addresses directly on OpenSea, press the corresponding button and utilize the link displayed afterwards.
To change the list layout back to normal, press the number button in the middle of the second buttonrow, just below the OpenSea button.
`;

export const LeaderboardPage: HelpPage = {
    embed: () => {
        return [
            new MessageEmbed()
            .setColor("#000")
            .setTitle("Display the leaderboard")
            .setDescription(description)
            .addField("Syntax", "/leaderboard")
        ];
    },
    buttonRows: () => {
        return [
            new MessageActionRow()
            .addComponents(
                backButton(HelpButton.commands),
                homeButton(),
                doneButton()
            )
        ];
    }
};