import { Command } from "./datamodel/Command";
import { HelpCommand } from "./commands/HelpCommand";
import { DwarfCommand } from "./commands/DwarfCommand";
import { TimestampCommand } from "./commands/TimestampCommand";
import { TimezoneCommand } from "./commands/TimezoneCommand";
import { GasCommand } from "./commands/GasCommand";
import { ReactionCommand } from "./commands/ReactionCommand";
import { BalanceCommand } from "./commands/BalanceCommand";

export const Commands: Command[] = [
    HelpCommand, 
    TimestampCommand, 
    TimezoneCommand, 
    GasCommand, 
    ReactionCommand
];
export const DegenDwarfCommands: Command[] = Commands.concat([
    DwarfCommand, 
    BalanceCommand
]);