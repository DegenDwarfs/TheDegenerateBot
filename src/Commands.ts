import { Command } from "./datamodel/Command";
import { HelpCommand } from "./commands/HelpCommand";
import { DwarfCommand } from "./commands/DwarfCommand";
import { TimestampCommand } from "./commands/TimestampCommand";
import { TimezoneCommand } from "./commands/TimezoneCommand";
import { GasCommand } from "./commands/GasCommand";
import { ReactionCommand } from "./commands/ReactionCommand";
import { BalanceCommand } from "./commands/BalanceCommand";
import { SecretHelpCommand } from "./commands/SecretHelpCommand";
import { SetupCommand } from "./commands/SetupCommand";
import { LeaderboardCommand } from "./commands/LeaderboardCommand";
import { SuggestionCommand } from "./commands/SuggestionCommand";

export const Commands: Command[] = [
    HelpCommand, 
    TimestampCommand, 
    TimezoneCommand, 
    GasCommand, 
    ReactionCommand,
    SecretHelpCommand,
    SetupCommand,
    LeaderboardCommand,
    SuggestionCommand
];
export const DegenDwarfCommands: Command[] = Commands.concat([
    DwarfCommand, 
    BalanceCommand
]);