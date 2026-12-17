import { Discord, Slash } from "discordx";
import { Category } from "@discordx/utilities";
import type { ChatInputCommandInteraction } from "discord.js";
import { appendFile, readFile, writeFile } from "node:fs/promises";

@Discord()
@Category("Experimental")
export default class AFKCommand {
    @Slash({ description: "entrar em modo AFK." })
    async afk(interaction: ChatInputCommandInteraction): Promise<void> {
        const { id } = interaction.user;
        let data: string;

        try {
            data = await readFile("afks.txt", "utf8");
        } catch (error) {
            if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
                await interaction.reply({ flags: "Ephemeral", content: `Ocorreu um erro: ${String(error)}` });
                return;
            }
            data = "";
        }

        if (data.includes(`${id}!id`)) {
            const upData = data
                .split("\n")
                .filter((line) => line !== `${id}!id`)
                .join("\n");
            await writeFile("afks.txt", upData ? `${upData}\n` : "", "utf8");
            await interaction.reply("Removido do modo AFK!");
            return;
        }

        try {
            await appendFile("afks.txt", `${id}!id\n`, "utf8");
            await interaction.reply("Você foi colocado em AFK!");
        } catch (error) {
            await interaction.reply({ flags: "Ephemeral", content: `Ocorreu um erro: ${String(error)}` });
        }
    }
}
