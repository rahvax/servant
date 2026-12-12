import { z } from "zod";
import { Discord, ModalComponent, Slash } from "discordx";
import { Category } from "@discordx/utilities";
import {
    EmbedBuilder,
    TextInputStyle,
    type ChatInputCommandInteraction,
    type ModalSubmitInteraction
} from "discord.js";

import { createLabel, createModal, createTextInput, res } from "#utils";

const schema = z
    .object({
        title: z.string().trim().max(256, "O título passou dos 256 caracteres."),
        description: z.string().trim().max(4096, "A descrição passou dos 4096 caracteres."),
        color: z
            .string()
            .trim()
            .regex(/^((#|0x)?[\da-f]{6})?$/i, "A cor deve estar em hexadecimal, por exemplo #5865F2 ou 5865F2.")
            .transform((value) => (value ? Number.parseInt(value.replace("#", ""), 16) : undefined))
    })
    .refine(({ title, description }) => title || description, { message: "Preencha o título ou a descrição." });

@Discord()
@Category("Experimental")
export default class EmbedCommand {
    @Slash({ description: "criar uma mensagem por embed para ser enviada." })
    async embed(interaction: ChatInputCommandInteraction) {
        await interaction.showModal(
            createModal({
                customId: "sendEmbed",
                title: "Enviar Embed",
                labels: [
                    createLabel({
                        label: "Título",
                        input: createTextInput({ customId: "title" })
                    }),
                    createLabel({
                        label: "Descrição",
                        input: createTextInput({
                            customId: "description",
                            style: TextInputStyle.Paragraph
                        })
                    }),
                    createLabel({
                        label: "Cor (hexadecimal)",
                        input: createTextInput({ customId: "color" })
                    })
                ]
            })
        );
    }

    @ModalComponent()
    async sendEmbed(interaction: ModalSubmitInteraction) {
        const { fields, channel } = interaction;

        const { success, data, error } = schema.safeParse({
            title: fields.getTextInputValue("title"),
            description: fields.getTextInputValue("description"),
            color: fields.getTextInputValue("color")
        });

        if (!success) {
            await interaction.reply(res.red(error.issues[0].message, { ephemeral: true }));
            return;
        }

        const { title, description, color } = data;

        const embed = new EmbedBuilder({
            title: title || undefined,
            description: description || undefined,
            color
        });

        if (channel?.isSendable()) {
            await channel.send({ embeds: [embed] });
            await interaction.deferUpdate();
            return;
        }

        await interaction.reply({ embeds: [embed] });
    }
}
