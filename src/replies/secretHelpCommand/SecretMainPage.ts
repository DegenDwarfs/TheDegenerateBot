import { MessageActionRow, MessageEmbed } from "discord.js";
import { commandsButton, doneButton, featuresButton } from "../../datamodel/HelpPageButtons";
import { HelpButton } from "../../datamodel/Buttons";
import { HelpPage } from "../../datamodel/HelpPage";

const description = `
**Structure**
The help pages are divided into different layers.
This is the main layer, you can always come back to it and restart your search.
The next layer contains overall categories with corresponding descriptions.
The layer below the categories contains in-depth information in regards to one specific topic.

**Navigation**
To navigate the different layers, use the buttons below. 
Depending on which page is currently open, the navigational options change correspondingly.
However, there are some default ones:
- Home: return to this exact page
- Back: move up one layer
- Done: Will close the navigation

**Commands**
Displays a list of currently available bot commands.

**Features**
Displays a list of currently existing functionality which works without direct bot command input.
`;

export const SecretMainPage: HelpPage = {
    embed: () => {
        return [
            new MessageEmbed()
            .setColor("#AA0000")
            .setTitle("Help - How to utilize this bot to its full potential.")
            .setDescription(description)
        ];
    },
    buttonRows: () => {
        return [
            new MessageActionRow()
            .addComponents(
                commandsButton(HelpButton.secretCommands),
                featuresButton(HelpButton.secretFeatures)
            ),
            new MessageActionRow()
            .addComponents(
                doneButton()
            )
        ];
    }
};