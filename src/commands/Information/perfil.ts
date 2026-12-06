import { Discord, Slash, SlashOption } from 'discordx';
import { Category } from '@discordx/utilities';
import { APIInteractionGuildMember, ApplicationCommandOptionType, CommandInteraction, GuildMember } from 'discord.js';

import { brBuilder } from '#utils';

@Discord()
@Category('Information')
export default class InfoCommand {
    @Slash({
        name: 'perfil',
        description: 'exibir informações de um usuário'
    })
    async information(
        @SlashOption({
            name: 'member',
            description: 'alvo para ver o comando',
            required: false,
            type: ApplicationCommandOptionType.Mentionable
        })
        member: GuildMember | APIInteractionGuildMember | undefined,
        interaction: CommandInteraction
    ): Promise<void> {
        member ??= await interaction.guild?.members.fetch(interaction?.user.id);
        if (member instanceof GuildMember) {
            interaction.reply(
                brBuilder(
                    `### Informações de ${member.user.username}`,
                    `\`ID\`: ${member?.id}`,
                    '',
                    '`Entrou em`:',
                    member?.joinedAt?.toLocaleDateString('pt-br') ?? '',
                    '`Criou em`:',
                    member?.user.createdAt.toLocaleDateString('pt-br')
                )
            );
        }
    }
}
