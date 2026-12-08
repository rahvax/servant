import { Discord, ModalComponent, Slash } from 'discordx';
import { Category } from '@discordx/utilities';
import {
    CommandInteraction,
    ModalBuilder,
    LabelBuilder,
    TextInputBuilder,
    TextInputStyle,
    ModalSubmitInteraction,
    EmbedBuilder
} from 'discord.js';

@Discord()
@Category('Experimental')
export default class EmbedCommand {
    @Slash({
        name: 'embed',
        description: 'criar uma mensagem por embed para ser enviada.'
    })
    async embed(interaction: CommandInteraction): Promise<void> {
        const modal = new ModalBuilder().setTitle('Enviar Embed').setCustomId('sendEmbed');
        const embedTitle = new LabelBuilder()
            .setLabel('Titulo')
            .setTextInputComponent(
                new TextInputBuilder().setCustomId('ModalTitle').setStyle(TextInputStyle.Short).setRequired(false)
            );
        const embedText = new LabelBuilder()
            .setLabel('Texto')
            .setTextInputComponent(
                new TextInputBuilder().setCustomId('ModalText').setStyle(TextInputStyle.Paragraph).setRequired(true)
            );

        modal.addLabelComponents(embedTitle, embedText);
        interaction.showModal(modal);
    }

    @ModalComponent()
    async sendEmbed(interaction: ModalSubmitInteraction): Promise<void> {
        const [inputTitle, inputText] = ['ModalTitle', 'ModalText'].map((id) =>
            interaction.fields.getTextInputValue(id)
        );
        const embed = new EmbedBuilder().setTitle(`${inputTitle}`).setDescription(`${inputText}`);
        const channel = interaction.channel;

        if (channel?.isSendable()) {
            await channel.send({ embeds: [embed] });
            interaction.deferUpdate();
            return;
        }
        interaction.reply({ embeds: [embed] });
    }
}
