import { Command } from "./Command";
import { HelpCommand } from "./commands/HelpCommand";

export const Commands: Command[] = [HelpCommand];
export const DegenDwarfCommands: Command[] = Commands.concat([]);