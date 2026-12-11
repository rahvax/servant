import { Discord, Slash } from "discordx";
import { Category } from "@discordx/utilities";
import type { ChatInputCommandInteraction } from "discord.js";

import { res } from "#utils";

@Discord()
@Category("Experimental")
export default class PingCommand {
    @Slash({ description: "Apenas um teste rápido da interação" })
    async ping(interaction: ChatInputCommandInteraction): Promise<void> {
        await interaction.reply(res.green("Pong!"));
    }
}
