import { z } from 'zod';
import { Discord, ModalComponent, Slash } from 'discordx';
import { Category } from '@discordx/utilities';
import { TextInputStyle, type CommandInteraction, type ModalSubmitInteraction } from 'discord.js';

import { createEmbed, createLabel, createModal, createTextInput, res } from '#utils';

const schema = z
    .object({
        title: z.string().trim().max(256, 'O título passou de 256 caracteres.'),
        description: z.string().trim().max(4096, 'A descrição passou de 4096 caracteres.')
    })
    .refine(({ title, description }) => title || description, { message: 'Preencha o título ou a descrição.' });

@Discord()
@Category('Experimental')
export default class EmbedCommand {
    @Slash({
        name: 'embed',
        description: 'criar uma mensagem por embed para ser enviada.'
    })
    async embed(interaction: CommandInteraction) {
        await interaction.showModal(
            createModal({
                customId: 'sendEmbed',
                title: 'Enviar Embed',
                labels: [
                    createLabel({
                        label: 'Titulo',
                        input: createTextInput({
                            customId: 'title',
                            required: false
                        })
                    }),
                    createLabel({
                        label: 'Descrição',
                        input: createTextInput({
                            customId: 'description',
                            style: TextInputStyle.Paragraph,
                            required: false
                        })
                    })
                ]
            })
        );
    }

    @ModalComponent()
    async sendEmbed(interaction: ModalSubmitInteraction) {
        const { fields, channel } = interaction;

        const { success, data, error } = schema.safeParse({
            title: fields.getTextInputValue('title'),
            description: fields.getTextInputValue('description')
        });

        if (!success) {
            await interaction.reply(res.red(error.issues[0].message, { ephemeral: true }));
            return;
        }

        const { title, description } = data;

        const embed = createEmbed({
            title: title || undefined,
            description: description || undefined
        });

        if (channel?.isSendable()) {
            await channel.send({ embeds: [embed] });
            await interaction.deferUpdate();
            return;
        }

        await interaction.reply({ embeds: [embed] });
    }
}
