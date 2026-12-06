import { Discord, Slash, SlashOption, Guard } from 'discordx';
import { Category } from '@discordx/utilities';
import { ApplicationCommandOptionType, type ChatInputCommandInteraction, type GuildMember } from 'discord.js';

import { BanPerm } from '#guards';
import { res } from '#utils';

@Discord()
@Category('Moderation')
export default class BanCommand {
    @Slash({
        name: 'ban',
        description: 'banir um membro do servidor.',
        dmPermission: false
    })
    @Guard(BanPerm)
    async ban(
        @SlashOption({
            name: 'alvo',
            description: 'membro para banir',
            required: true,
            type: ApplicationCommandOptionType.User
        })
        target: GuildMember,

        @SlashOption({
            name: 'reason',
            description: 'motivo para o banimento',
            type: ApplicationCommandOptionType.String
        })
        reason = 'Sem motivo',

        interaction: ChatInputCommandInteraction<'cached'>
    ) {
        const { member } = interaction;

        if (!target.bannable) {
            return interaction.reply(res.red('Não posso banir este membro.'));
        }

        if (member.roles.highest.comparePositionTo(target.roles.highest) <= 0) {
            return interaction.reply(res.red('Você não pode banir este membro.'));
        }

        try {
            await target.ban({ reason: `${member.user.username} | ${reason}` });
        } catch (error) {
            console.error(error);
            return interaction.reply(res.red(`Não foi possível banir ${target}.`));
        }

        await interaction.reply(res.green(`Banido ${target} por *${reason}*.`));
    }
}
