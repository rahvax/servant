import { z } from "zod";
import { ButtonComponent, Discord, ModalComponent, Slash } from "discordx";
import { Category } from "@discordx/utilities";
import {
    ButtonBuilder,
    ButtonStyle,
    EmbedBuilder,
    TextInputStyle,
    type ButtonInteraction,
    type ChatInputCommandInteraction,
    type ModalSubmitInteraction
} from "discord.js";

import { brBuilder, createLabel, createModal, createRow, createSeparator, createTextInput, res } from "#utils";

const embedSchema = z
    .object({
        title: z
            .string()
            .trim()
            .max(256, "O título passou dos 256 caracteres.")
            .transform((value) => value || undefined),
        description: z
            .string()
            .trim()
            .max(4096, "A descrição passou dos 4096 caracteres.")
            .transform((value) => value || undefined),
        color: z
            .string()
            .trim()
            .regex(/^((#|0x)?[\da-f]{6})?$/i, "Use uma cor hexadecimal, como #5865F2.")
            .transform((value) => (value ? Number.parseInt(value.replace("#", ""), 16) : undefined))
    })
    .refine(({ title, description }) => title || description, "Preencha o título ou a descrição.");

type Draft = z.input<typeof embedSchema>;

const inputs = new Map<string, Draft>();

function createForm(draft?: Draft) {
    return createModal(
        "/embed/send",
        "Enviar embed",
        createLabel(
            "Título",
            createTextInput("title", {
                value: draft?.title,
                required: false
            })
        ),
        createLabel(
            "Descrição",
            createTextInput("description", {
                value: draft?.description,
                style: TextInputStyle.Paragraph,
                required: false
            })
        ),
        createLabel(
            "Cor (hexadecimal)",
            createTextInput("color", {
                value: draft?.color,
                required: false
            })
        )
    );
}

@Discord()
@Category("Information")
export class EmbedCommand {
    @Slash({ description: "Cria e envia uma mensagem com embed." })
    async embed(interaction: ChatInputCommandInteraction) {
        await interaction.showModal(createForm());
    }

    @ButtonComponent({ id: "/embed/retry" })
    async retryEmbed(interaction: ButtonInteraction) {
        const input = inputs.get(interaction.message.id);

        await interaction.showModal(createForm(input));
    }

    @ModalComponent({ id: "/embed/send" })
    async sendEmbed(interaction: ModalSubmitInteraction) {
        const { channel, fields } = interaction;

        if (!channel?.isSendable()) {
            await interaction.reply(res.red("Não é possível enviar embeds neste canal.").private());
            return;
        }

        const input = {
            title: fields.getTextInputValue("title"),
            description: fields.getTextInputValue("description"),
            color: fields.getTextInputValue("color")
        };

        const { data, error } = embedSchema.safeParse(input);

        if (data) {
            const { title, description, color } = data;

            const embed = new EmbedBuilder({ title, description, color });

            await channel.send({ embeds: [embed] });
        }

        const invalidFormReply = ({ issues }: z.ZodError) => {
            const errors = issues.map(({ message }) => `- ${message}`);
            const content = brBuilder("### Não foi possível enviar a embed", ...errors);

            const row = createRow(
                new ButtonBuilder({
                    customId: "/embed/retry",
                    label: "Tentar novamente",
                    style: ButtonStyle.Secondary
                })
            );

            return res.red(content).withComponents(createSeparator(), row);
        };

        const reply = error ? invalidFormReply(error) : res.green("Embed enviada com sucesso.");

        await (interaction.isFromMessage() ? interaction.update(reply) : interaction.reply(reply.private()));

        const message = await interaction.fetchReply();
        if (error) {
            inputs.set(message.id, input);
            return;
        }

        inputs.delete(message.id);
    }
}
