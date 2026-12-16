import { Discord, Slash } from "discordx";
import { Category } from "@discordx/utilities";
import type { ChatInputCommandInteraction } from "discord.js";
import { appendFileSync, readFile } from "node:fs";

@Discord()
@Category("Experimental")
export default class AFKCommand {
    @Slash({ description: "Apenas um teste rápido da interação" })
    async afk(interaction: ChatInputCommandInteraction): Promise<void> {
        const { member } = interaction;
        readFile("afks.txt", "utf8", (err, data) => {
            if (err) {
                interaction.reply(`Não foi possível ler o arquivo: ${err}`);
                return;
            }
            if (data.includes(`${member?.user.id}!id`)) {
                interaction.reply(`Você já está em AFK!`);
            }
        });
        appendFileSync("afks.txt", `${member?.user.id}!id\n`);
        interaction.reply(`Você foi colocado em AFK!`);
    }
}
