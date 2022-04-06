import { ApplicationCommandChoicesData, ApplicationCommandPermissionData, ApplicationCommandSubCommandData, CommandInteraction, Constants, Guild } from "discord.js";
import { removeEmojiForKeyword } from "../replies/reactionCommand/removeEmojiForKeyword";
import { Command } from "../datamodel/Command";
import { addEmojisForKeyword } from "../replies/reactionCommand/addEmojisForKeyword";

export enum ReactionCommandOptionNames {
    keyword = "keyword",
    emoji = "emoji",
    emoji2 = "emoji2",
    emoji3 = "emoji3",
    emoji4 = "emoji4",
    emoji5 = "emoji5",
    add = "add",
    remove = "remove"
}

const keywordStringOption: ApplicationCommandChoicesData = {
    name: ReactionCommandOptionNames.keyword,
    description: "The keyword which triggers the reaction.",
    type: Constants.ApplicationCommandOptionTypes.STRING,
    required: true
};

function createEmojiOption(name: ReactionCommandOptionNames, required: boolean): ApplicationCommandChoicesData {
    const option: ApplicationCommandChoicesData = {
        name: name,
        description: "An emoji, which is triggered by the respective keyword",
        type: Constants.ApplicationCommandOptionTypes.STRING,
        required: required
    };
    return option;
}

const addReactionSubcommand: ApplicationCommandSubCommandData = {
    name: ReactionCommandOptionNames.add,
    description: "Add (an) emoji(s) to the list of automatic reactions.",
    type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND,
    options: [
        keywordStringOption,
        createEmojiOption(ReactionCommandOptionNames.emoji, true),
        createEmojiOption(ReactionCommandOptionNames.emoji5, false),
        createEmojiOption(ReactionCommandOptionNames.emoji4, false),
        createEmojiOption(ReactionCommandOptionNames.emoji3, false),
        createEmojiOption(ReactionCommandOptionNames.emoji2, false),
    ]
};

const removeReactionSubCommand: ApplicationCommandSubCommandData = {
    name: ReactionCommandOptionNames.remove,
    description: "Remove an emoji from the list of automatic reactions.",
    type: Constants.ApplicationCommandOptionTypes.SUB_COMMAND,
    options: [
        keywordStringOption,
        createEmojiOption(ReactionCommandOptionNames.emoji, true)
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
            case ReactionCommandOptionNames.add:
                addEmojisForKeyword(interaction);
                break;

            case ReactionCommandOptionNames.remove:
                removeEmojiForKeyword(interaction);
                break;
        
            default:
                break;
        }
    }
};