import { Discord, Slash } from "discordx";
import { Category } from "@discordx/utilities";
import type { ChatInputCommandInteraction } from "discord.js";

@Discord()
@Category("Experimental")
export default class AFKCommand {
    @Slash({ description: "Apenas um teste rápido da interação" })
    async AFK(interaction: ChatInputCommandInteraction): Promise<void> {
        interaction.deferReply();

        interaction.editReply(`Você foi colocado em AFK!`);
    }
}
