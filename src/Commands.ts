import { Command } from "./datamodel/Command";
import { HelpCommand } from "./commands/HelpCommand";
import { DwarfCommand } from "./commands/DwarfCommand";
import { TimestampCommand } from "./commands/TimestampCommand";

export const Commands: Command[] = [HelpCommand, TimestampCommand];
export const DegenDwarfCommands: Command[] = Commands.concat([DwarfCommand]);