import { ButtonInteraction, GuildMember } from "discord.js";
import { degenDwarfDiscordGuildID } from "../../utilities/dotenv";
import { HelpButton } from "../../datamodel/Buttons";
import { FeaturesPage } from "./helpPages/FeaturesPage";
import { CommandsPage } from "./helpPages/CommandsPage";
import { BalancePage } from "../secretHelpCommand/commandPages/BalancePage";
import { MainPage } from "./helpPages/MainPage";
import { TimezonePage } from "./helpPages/commandPages/TimezonePage";
import { TimestampPage } from "./helpPages/commandPages/TimestampPage";
import { GasPage } from "./helpPages/commandPages/GasPage";
import { DwarfPage } from "./helpPages/commandPages/DwarfPage";
import { TimestampConversionPage } from "./helpPages/featurePages/TimestampConversionPage";
import { SecretMainPage } from "../secretHelpCommand/SecretMainPage";
import { SecretFeaturesPage } from "../secretHelpCommand/SecretFeaturesPage";
import { SecretCommandsPage } from "../secretHelpCommand/SecretCommandsPage";
import { ReactionPage } from "../secretHelpCommand/commandPages/ReactionPage";
import { LeaderboardPage } from "./helpPages/commandPages/LeaderboardPage";
import { SuggestionsPage } from "./helpPages/commandPages/SuggestionPage";

export function checkForHelpInteraction(interaction: ButtonInteraction) {
    const isAdmin = (interaction.member as GuildMember).permissions.has("ADMINISTRATOR") as boolean;
    const isInDwarfGuild = interaction.guildId === degenDwarfDiscordGuildID;
    switch (interaction.customId) {
        case HelpButton.home:
            interaction.update({ 
                embeds: MainPage.embed(isAdmin, isInDwarfGuild), 
                components: MainPage.buttonRows(isAdmin, isInDwarfGuild) 
            });
            break;
        case HelpButton.commands:
            interaction.update({ 
                embeds: CommandsPage.embed(isAdmin, isInDwarfGuild), 
                components: CommandsPage.buttonRows(isAdmin, isInDwarfGuild) 
            });
            break;
        case HelpButton.features:
            interaction.update({ 
                embeds: FeaturesPage.embed(isAdmin, isInDwarfGuild), 
                components: FeaturesPage.buttonRows(isAdmin, isInDwarfGuild) 
            });
            break;
        case HelpButton.done:
            interaction.update({ components: [] });
            break;
        case HelpButton.timezone:
            interaction.update({ 
                embeds: TimezonePage.embed(isAdmin, isInDwarfGuild), 
                components: TimezonePage.buttonRows(isAdmin, isInDwarfGuild) 
            });
            break;
        case HelpButton.timestamp:
            interaction.update({ 
                embeds: TimestampPage.embed(isAdmin, isInDwarfGuild), 
                components: TimestampPage.buttonRows(isAdmin, isInDwarfGuild) 
            });
            break;
        case HelpButton.gas:
            interaction.update({ 
                embeds: GasPage.embed(isAdmin, isInDwarfGuild), 
                components: GasPage.buttonRows(isAdmin, isInDwarfGuild) 
            });
            break;
        case HelpButton.leaderboard:
            interaction.update({ 
                embeds: LeaderboardPage.embed(isAdmin, isInDwarfGuild), 
                components: LeaderboardPage.buttonRows(isAdmin, isInDwarfGuild) 
            });
            break;
        case HelpButton.suggestion:
            interaction.update({ 
                embeds: SuggestionsPage.embed(isAdmin, isInDwarfGuild), 
                components: SuggestionsPage.buttonRows(isAdmin, isInDwarfGuild) 
            });
            break;
        case HelpButton.dwarf:
            interaction.update({ 
                embeds: DwarfPage.embed(isAdmin, isInDwarfGuild), 
                components: DwarfPage.buttonRows(isAdmin, isInDwarfGuild) 
            });
            break;
        case HelpButton.balance:
            interaction.update({ 
                embeds: BalancePage.embed(isAdmin, isInDwarfGuild), 
                components: BalancePage.buttonRows(isAdmin, isInDwarfGuild) 
            });
            break;
        case HelpButton.reaction:
            interaction.update({ 
                embeds: ReactionPage.embed(isAdmin, isInDwarfGuild), 
                components: ReactionPage.buttonRows(isAdmin, isInDwarfGuild) 
            });
            break;
        case HelpButton.timestampConversion:
            interaction.update({ 
                embeds: TimestampConversionPage.embed(isAdmin, isInDwarfGuild), 
                components: TimestampConversionPage.buttonRows(isAdmin, isInDwarfGuild) 
            });
            break;
        case HelpButton.secretHome:
            interaction.update({
                embeds: SecretMainPage.embed(isAdmin, isInDwarfGuild),
                components: SecretMainPage.buttonRows(isAdmin, isInDwarfGuild)
            });
            break;
        case HelpButton.secretCommands:
            interaction.update({
                embeds: SecretCommandsPage.embed(isAdmin, isInDwarfGuild),
                components: SecretCommandsPage.buttonRows(isAdmin, isInDwarfGuild)
            });
            break;
        case HelpButton.secretFeatures:
            interaction.update({
                embeds: SecretFeaturesPage.embed(isAdmin, isInDwarfGuild),
                components: SecretFeaturesPage.buttonRows(isAdmin, isInDwarfGuild)
            });
            break;
        default:
            break;
    }
}