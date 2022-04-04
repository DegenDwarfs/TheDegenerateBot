import { CommandInteraction } from "discord.js";
import { timezonesDB } from "../../utilities/kevy";

export async function deleteTimezone(interaction: CommandInteraction) {
    if (!interaction.inGuild()) return;
    const db = timezonesDB(interaction.guildId);
    const timezone = await db.get(interaction.user.id);
    if (timezone) {
        await db.delete(interaction.user.id);
        return interaction.reply({ content: "Timezone successfully deleted.", ephemeral: true  });
    }
    return interaction.reply({ content: "No timezone to delete.", ephemeral: true });
}