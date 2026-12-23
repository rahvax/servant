import { type ArgsOf, Client, Discord, On } from "discordx";
import { EmbedBuilder } from "discord.js";

@Discord()
export default class MessageCreateEvent {
    @On({ event: "messageCreate" })
    async onMessage([message]: ArgsOf<"messageCreate">, _client: Client) {
        if (!Client || !_client) return; // só para o LINT não encher o saco
        if (message.author == message.client.user) return;

        /* Responder a uma menção do bot */
        if (
            message.mentions.has(message.client.user, {
                ignoreEveryone: true,
                ignoreRoles: true,
                ignoreRepliedUser: true
            })
        ) {
            const embed = new EmbedBuilder({
                title: "Sobre Mim",
                description:
                    "Sou um bot de moderação do servidor feito pelos membros. Minha função é servir de forma simples e diretaas necessidades do grupo. Participe do meu desenvolvimento pelo meu [Github](https://github.com/alfhgp/servant).",
                thumbnail: {
                    url: `${message.client.user.avatarURL()}`
                }
            });
            return message.reply({ embeds: [embed] });
        }
    }
}
