import { ApplicationCommandChoicesData, ApplicationCommandPermissionData, ApplicationCommandSubCommandData, CommandInteraction, Constants, Guild } from "discord.js";
import { Command } from "../datamodel/Command";
import { addEmojisForKeyword } from "../replies/reactionCommand/addEmojisForKeyword";

const keywordStringOption: ApplicationCommandChoicesData = {
    name: "keyword",
    description: "The keyword which triggers the reaction.",
    type: Constants.ApplicationCommandOptionTypes.STRING,
    required: true
};

function createEmojiOption(index: string, required: boolean): ApplicationCommandChoicesData {
    const option: ApplicationCommandChoicesData = {
        name: `emoji${index}`,
        description: "An emoji, which is triggered by the respective keyword",
        type: Constants.ApplicationCommandOptionTypes.STRING,
        required: required
    };
    return option;
}

const addReactionSubcommand: ApplicationCommandSubCommandData = {
    name: "add",
    description: "Add (an) emoji(s) to the list of automatic reactions.",
    type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND,
    options: [
        keywordStringOption,
        createEmojiOption("", true),
        createEmojiOption("5", false),
        createEmojiOption("4", false),
        createEmojiOption("3", false),
        createEmojiOption("2", false),
    ]
};

const removeReactionSubCommand: ApplicationCommandSubCommandData = {
    name: "remove",
    description: "Remove an emoji from the list of automatic reactions.",
    type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND,
    options: [
        keywordStringOption,
        createEmojiOption("", true)
    ]
};

export const ReactionCommand: Command = {
    name: "reaction",
    description: "Add/remove emojis to the list of automatic reactions.",
    defaultPermission: false,
    options: [
        addReactionSubcommand,
        removeReactionSubCommand
    ],
    permissions: async (guild: Guild) => { 
        const permissions: ApplicationCommandPermissionData[] = [
            {
                id: guild.roles.everyone.id,
                type: Constants.ApplicationCommandPermissionTypes.ROLE,
                permission: false
            },
            {
                id: guild.ownerId,
                type: Constants.ApplicationCommandPermissionTypes.USER,
                permission: true
            }
        ];
        const serverRoles = await guild.roles.fetch();
        serverRoles.forEach(role => {
            if (role.permissions.has("ADMINISTRATOR")) {
                permissions.push({
                    id: role.id,
                    type: Constants.ApplicationCommandPermissionTypes.ROLE,
                    permission: true,
                });
            }
        });
        return permissions;
     },
    execute: async (interaction: CommandInteraction) => {
        switch (interaction.options.getSubcommand()) {
            case "add":
                addEmojisForKeyword(interaction);
                break;

            case "remove":
                break;
        
            default:
                break;
        }
    }
};