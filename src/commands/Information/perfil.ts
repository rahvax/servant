import { Discord, Slash, SlashOption } from 'discordx';
import { Category } from '@discordx/utilities';
import {
    ApplicationCommandOptionType,
    type ChatInputCommandInteraction,
    type GuildMember,
    type User
} from 'discord.js';
import { brBuilder } from '#utils';

@Discord()
@Category('Information')
export default class InfoCommand {
    @Slash({ description: 'exibir informações de um usuário' })
    async perfil(
        @SlashOption({
            name: 'user',
            description: 'alvo para ver o comando',
            required: false,
            type: ApplicationCommandOptionType.User
        })
        target: User | GuildMember | undefined,
        interaction: ChatInputCommandInteraction
    ) {
        const { id } = target ?? interaction.user;
        const { joinedAt, user } = await interaction.guild!.members.fetch(id);

        await interaction.reply(
            brBuilder(
                `### Informações de ${user.username}`,
                `\`ID\`: ${id}`,
                '',
                '`Entrou em`:',
                joinedAt!.toLocaleDateString('pt-br'),
                '`Criou em`:',
                user.createdAt.toLocaleDateString('pt-br')
            )
        );
    }
}
