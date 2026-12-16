import { Discord, Slash } from "discordx";
import { Category } from "@discordx/utilities";
import type { ChatInputCommandInteraction } from "discord.js";
import { appendFileSync } from "node:fs";

@Discord()
@Category("Experimental")
export default class AFKCommand {
    @Slash({ description: "Apenas um teste rápido da interação" })
    async afk(interaction: ChatInputCommandInteraction): Promise<void> {
        const { member } = interaction;

        appendFileSync("afks.txt", `${member?.user.id}!id\n`);
        interaction.reply(`Você foi colocado em AFK!`);
    }
}
