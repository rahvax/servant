import { Discord, Slash, SlashOption } from 'discordx';
import { Category } from '@discordx/utilities';
import {
    ApplicationCommandOptionType,
    GuildMember,
    type APIInteractionGuildMember,
    type ChatInputCommandInteraction
} from 'discord.js';

import { brBuilder } from '#utils';

@Discord()
@Category('Information')
export default class AvatarCommand {
    @Slash({ description: 'Exibir o avatar de alguém' })
    async avatar(
        @SlashOption({
            name: 'member',
            description: 'alvo para ver o avatar',
            required: false,
            type: ApplicationCommandOptionType.Mentionable
        })
        member: GuildMember | APIInteractionGuildMember | undefined,
        interaction: ChatInputCommandInteraction
    ): Promise<void> {
        member ??= await interaction.guild?.members.fetch(interaction?.user.id);
        if (member instanceof GuildMember) {
            interaction.reply(brBuilder(`Avatar de ${member}`, `${member?.user.avatarURL()}`));
        }
    }
}
