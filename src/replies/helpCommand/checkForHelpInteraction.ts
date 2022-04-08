import { ButtonInteraction, GuildMember } from "discord.js";
import { degenDwarfDiscordGuildID } from "../../utilities/dotenv";
import { HelpButton } from "../../datamodel/Buttons";
import { FeaturesPage } from "./helpPages/FeaturesPage";
import { CommandsPage } from "./helpPages/CommandsPage";
import { BalancePage } from "./helpPages/commandPages/BalancePage";
import { MainPage } from "./helpPages/MainPage";
import { TimezonePage } from "./helpPages/commandPages/TimezonePage";
import { TimestampPage } from "./helpPages/commandPages/TimestampPage";
import { GasPage } from "./helpPages/commandPages/GasPage";
import { DwarfPage } from "./helpPages/commandPages/DwarfPage";
import { ReactionPage } from "./helpPages/commandPages/ReactionPage";
import { TimestampConversionPage } from "./helpPages/featurePages/TimestampConversionPage";

export function checkForHelpInteraction(interaction: ButtonInteraction) {
    const isAdmin = (interaction.member as GuildMember).permissions.has("ADMINISTRATOR") as boolean;
    const isInDwarfGuild = interaction.guildId === degenDwarfDiscordGuildID;
    switch (interaction.customId) {
        case HelpButton.home:
            interaction.update({ embeds: MainPage.embed, components: MainPage.buttonRows(isAdmin, isInDwarfGuild) });
            break;
        case HelpButton.commands:
            interaction.update({ embeds: CommandsPage.embed, components: CommandsPage.buttonRows(isAdmin, isInDwarfGuild) });
            break;
        case HelpButton.features:
            interaction.update({ embeds: FeaturesPage.embed, components: FeaturesPage.buttonRows(isAdmin, isInDwarfGuild) });
            break;
        case HelpButton.done:
            interaction.update({ components: [] });
            break;
        case HelpButton.timezone:
            interaction.update({ embeds: TimezonePage.embed, components: TimezonePage.buttonRows(isAdmin, isInDwarfGuild) });
            break;
        case HelpButton.timestamp:
            interaction.update({ embeds: TimestampPage.embed, components: TimestampPage.buttonRows(isAdmin, isInDwarfGuild) });
            break;
        case HelpButton.gas:
            interaction.update({ embeds: GasPage.embed, components: GasPage.buttonRows(isAdmin, isInDwarfGuild) });
            break;
        case HelpButton.dwarf:
            interaction.update({ embeds: DwarfPage.embed, components: DwarfPage.buttonRows(isAdmin, isInDwarfGuild) });
            break;
        case HelpButton.balance:
            interaction.update({ embeds: BalancePage.embed, components: BalancePage.buttonRows(isAdmin, isInDwarfGuild) });
            break;
        case HelpButton.reaction:
            interaction.update({ embeds: ReactionPage.embed, components: ReactionPage.buttonRows(isAdmin, isInDwarfGuild) });
            break;
        case HelpButton.timestampConversion:
            interaction.update({ embeds: TimestampConversionPage.embed, components: TimestampConversionPage.buttonRows(isAdmin, isInDwarfGuild) });
            break;
        default:
            break;
    }
}