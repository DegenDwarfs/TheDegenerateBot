import dotenv = require("dotenv");
dotenv.config();

export const botTokenID = process.env.BOT_TOKEN_ID;
export const etherscanAPIKey = process.env.ETHERSCAN_API_KEY;
export const degenDwarfDiscordGuildID = process.env.DEGEN_DWARF_DISCORD_GUILD_ID;
export const dmLogUserID = process.env.DM_LOG_USER_ID;
export const mintAddress = "0x9091C144218D3Ab99C716833404B74A87aea4c74";
export const infuraID = process.env.INFURA_PROJECT_ID;
export const infuraSecret = process.env.INFURA_PROJECT_SECRET;
export const clientId = process.env.CLIENT_ID as string;
export const clientSecret = process.env.CLIENT_SECRET as string;


