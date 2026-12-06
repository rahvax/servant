import { Discord, Slash, SlashOption, Guard } from 'discordx';
import { Category } from '@discordx/utilities';
import { ApplicationCommandOptionType, type ChatInputCommandInteraction, type GuildMember } from 'discord.js';

import { KickPerm } from '#guards';
import { res } from '#utils';

@Discord()
@Category('Moderation')
export default class KickCommand {
    @Slash({
        name: 'kick',
        description: 'expulsar um membro do servidor.',
        dmPermission: false
    })
    @Guard(KickPerm)
    async kick(
        @SlashOption({
            name: 'alvo',
            description: 'membro para expulsar',
            required: true,
            type: ApplicationCommandOptionType.User
        })
        target: GuildMember,

        @SlashOption({
            name: 'reason',
            description: 'motivo para a expulsão',
            type: ApplicationCommandOptionType.String
        })
        reason = 'Sem motivo',

        interaction: ChatInputCommandInteraction<'cached'>
    ) {
        const { member } = interaction;

        if (!target.kickable) {
            return interaction.reply(res.red('Não posso expulsar este membro.'));
        }

        if (member.roles.highest.comparePositionTo(target.roles.highest) <= 0) {
            return interaction.reply(res.red('Você não pode expulsar este membro.'));
        }

        try {
            await target.kick(`${member.user.username} | ${reason}`);
        } catch (error) {
            console.error(error);
            return interaction.reply(res.red(`Não foi possível expulsar ${target}.`));
        }

        await interaction.reply(res.green(`Expulso ${target} por *${reason}*.`));
    }
}
