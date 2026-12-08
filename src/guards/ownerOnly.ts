import type { ChatInputCommandInteraction } from 'discord.js';
import type { GuardFunction } from 'discordx';

import { env } from '#env';
import { res } from '#utils';

export const OwnerOnly: GuardFunction<ChatInputCommandInteraction> = async (interaction, _client, next) => {
    if (!env.OWNERS_ID.includes(interaction.user.id)) {
        await interaction.reply(res.red('Apenas o dono do bot pode usar este comando.'));
        return;
    }

    await next();
};
