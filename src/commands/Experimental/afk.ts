import { Discord, Slash } from "discordx";
import { Category } from "@discordx/utilities";
import type { ChatInputCommandInteraction } from "discord.js";
import { appendFile, readFile } from "node:fs/promises";

@Discord()
@Category("Experimental")
export default class AFKCommand {
    @Slash({ description: "Entrar em modo AFK." })
    async afk(interaction: ChatInputCommandInteraction): Promise<void> {
        const userId = interaction.user.id;
        let data: string;

        try {
            data = await readFile("afks.txt", "utf8");
        } catch (error) {
            if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
                await interaction.reply(`Não foi possível ler o arquivo: ${String(error)}`);
                return;
            }
            data = "";
        }

        if (data.includes(`${userId}!id`)) {
            await interaction.reply("Você já está em AFK!");
            return;
        }

        try {
            await appendFile("afks.txt", `${userId}!id\n`, "utf8");
            await interaction.reply("Você foi colocado em AFK!");
        } catch (error) {
            await interaction.reply(`Não foi possível salvar o estado AFK: ${String(error)}`);
        }
    }
}
