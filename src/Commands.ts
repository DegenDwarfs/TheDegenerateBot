import { Command } from "./datamodel/Command";
import { HelpCommand } from "./commands/HelpCommand";
import { DwarfCommand } from "./commands/DwarfCommand";
import { TimestampCommand } from "./commands/TimestampCommand";
import { TimezoneCommand } from "./commands/TimezoneCommand";
import { GasCommand } from "./commands/GasCommand";

export const Commands: Command[] = [HelpCommand, TimestampCommand, TimezoneCommand, GasCommand];
export const DegenDwarfCommands: Command[] = Commands.concat([DwarfCommand]);