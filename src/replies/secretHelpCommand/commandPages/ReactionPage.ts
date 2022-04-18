import { MessageActionRow, MessageEmbed } from "discord.js";
import { HelpButton } from "../../../datamodel/Buttons";
import { HelpPage } from "../../../datamodel/HelpPage";
import { backButton, doneButton, homeButton } from "../../../datamodel/HelpPageButtons";

const addReactionDescription = `
Use this command to configure a keyword the bot should react upon with one or more given emojis.
You can set up to five emojis at a time. The keyword must be a string, but otherwise there are no restrictions.

**DISCLAIMER**
This just works with custom guild emojis.
`;

const removeReactionDescription = `
Use this command to remove a emoji from the list of reactions for a specific keyword.
Obviously, the combination of emoji and keyword must exist already.
`;

export const ReactionPage: HelpPage = {
    embed: () => {
        return [
            new MessageEmbed()
            .setColor("#AA0000")
            .setTitle("Add one or more reaction(s) to a specific keyword.")
            .setDescription(addReactionDescription)
            .addField("Syntax", "/reaction add `<keyword>` `<emoji>`")
            .addField("Parameter - keyword", "Can be any string you like, even multiple words or emojis.")
            .addField("Parameter - emoji", "One of the server emojis.")
            .addField("Parameter - emoji[2-5]", "Same as `emoji`, but optional."),
            new MessageEmbed()
            .setColor("#AA0000")
            .setTitle("Remove one reaction for a specific keyword.")
            .setDescription(removeReactionDescription)
            .addField("Syntax", "/reaction remove `<keyword>` `<emoji>`")
            .addField("Parameter - keyword", "Needs to be one of the configured keywords.")
            .addField("Parameter - emoji", "One of the server emojis.")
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