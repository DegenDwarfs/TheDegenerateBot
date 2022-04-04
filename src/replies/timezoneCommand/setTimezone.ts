import { CommandInteraction } from "discord.js";
import { processTimezone } from "../../utilities/dateHandling";
import { timezonesDB } from "../../utilities/kevy";

export async function setTimezone(interaction: CommandInteraction) {
    if (!interaction.inGuild()) return;
    const iTimezone = interaction.options.getString("timezone");
    if (iTimezone) {
        try {
            const timezone = processTimezone(iTimezone);
            await timezonesDB(interaction.guildId).set(interaction.user.id, timezone);
            return interaction.reply({ content: "Timezone successfully set.", ephemeral: true });
        } catch (error) {
            if (!(error instanceof Error)) { throw error; }
            return interaction.reply({ content: error.message, ephemeral: true });
        } 
    } else {
        return interaction.reply({ content: "Please provide a non-empty timezone.", ephemeral: true });
    }
}