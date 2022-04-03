import { Command } from "./datamodel/Command";
import { HelpCommand } from "./commands/HelpCommand";
import { DwarfCommand } from "./commands/DwarfCommand";

export const Commands: Command[] = [HelpCommand];
export const DegenDwarfCommands: Command[] = Commands.concat([DwarfCommand]);