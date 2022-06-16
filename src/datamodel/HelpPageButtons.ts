import { Constants, MessageButton } from "discord.js";
import { HelpButton } from "./Buttons";

export function homeButton(id: HelpButton = HelpButton.home): MessageButton {
    return new MessageButton()
    .setCustomId(id)
    .setLabel(HelpButton.home)
    .setStyle(Constants.MessageButtonStyles.PRIMARY)
    .setEmoji("🔄");
}

export function backButton(id: HelpButton): MessageButton {
    return new MessageButton()
    .setCustomId(id)
    .setLabel(HelpButton.back)
    .setStyle(Constants.MessageButtonStyles.PRIMARY)
    .setEmoji("↩️");
}

export function doneButton(): MessageButton {
    return new MessageButton()
    .setCustomId(HelpButton.done)
    .setLabel(HelpButton.done)
    .setStyle(Constants.MessageButtonStyles.DANGER);
}

export function commandsButton(id: HelpButton = HelpButton.commands): MessageButton {
    return new MessageButton()
    .setCustomId(id)
    .setLabel(HelpButton.commands)
    .setStyle(Constants.MessageButtonStyles.SECONDARY);
}

export function featuresButton(id: HelpButton = HelpButton.features): MessageButton {
    return new MessageButton()
    .setCustomId(id)
    .setLabel(HelpButton.features)
    .setStyle(Constants.MessageButtonStyles.SECONDARY);
}

export function timezoneButton(id: HelpButton = HelpButton.timezone): MessageButton {
    return new MessageButton()
    .setCustomId(id)
    .setLabel(HelpButton.timezone)
    .setStyle(Constants.MessageButtonStyles.SECONDARY);
}

export function timestampButton(id: HelpButton = HelpButton.timestamp): MessageButton {
    return new MessageButton()
    .setCustomId(id)
    .setLabel(HelpButton.timestamp)
    .setStyle(Constants.MessageButtonStyles.SECONDARY);
}

export function gasButton(id: HelpButton = HelpButton.gas): MessageButton {
    return new MessageButton()
    .setCustomId(id)
    .setLabel(HelpButton.gas)
    .setStyle(Constants.MessageButtonStyles.SECONDARY);
}

export function leaderboardButton(id: HelpButton = HelpButton.leaderboard): MessageButton {
    return new MessageButton()
    .setCustomId(id)
    .setLabel(HelpButton.leaderboard)
    .setStyle(Constants.MessageButtonStyles.SECONDARY);
}

export function suggestionButton(id: HelpButton = HelpButton.suggestion): MessageButton {
    return new MessageButton()
    .setCustomId(id)
    .setLabel(HelpButton.suggestion)
    .setStyle(Constants.MessageButtonStyles.SECONDARY);
}

export function dwarfButton(id: HelpButton = HelpButton.dwarf): MessageButton {
    return new MessageButton()
    .setCustomId(id)
    .setLabel(HelpButton.dwarf)
    .setStyle(Constants.MessageButtonStyles.SECONDARY)
    .setEmoji("<:ddshield:939336140694122598>");
}

export function balanceButton(id: HelpButton = HelpButton.balance): MessageButton {
    return new MessageButton()
    .setCustomId(id)
    .setLabel(HelpButton.balance)
    .setStyle(Constants.MessageButtonStyles.SECONDARY)
    .setEmoji("❗");
}

export function reactionButton(id: HelpButton = HelpButton.reaction): MessageButton {
    return new MessageButton()
    .setCustomId(id)
    .setLabel(HelpButton.reaction)
    .setStyle(Constants.MessageButtonStyles.SECONDARY)
    .setEmoji("❗");
}
export function timestampConversionButton(id: HelpButton = HelpButton.timestampConversion): MessageButton {
    return new MessageButton()
    .setCustomId(id)
    .setLabel(HelpButton.timestampConversion)
    .setStyle(Constants.MessageButtonStyles.SECONDARY);
}