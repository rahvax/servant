/**
 * Servant, um bom simples de moderação
 * Nosso foco é entregar recursos e comandos personalizados, e isso reflete ao nosso código.
 *
 * Nosso servidor: .gg/PuczGCpv4E
 * Por: Alfheim
 */
import 'reflect-metadata';
import { container } from 'tsyringe';
import { Client, DIService, tsyringeDependencyRegistryEngine } from 'discordx';
import { importx, dirname } from '@discordx/importer';
import { GatewayIntentBits } from 'discord.js';

import { env } from '#env';

DIService.engine = tsyringeDependencyRegistryEngine.setInjector(container);

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ],
    botId: env.BOT_ID,
    silent: false,
    botGuilds: env.GUILD_ID ? [env.GUILD_ID] : []
});

async function main() {
    await importx(`${dirname(import.meta.url)}/{events,commands}/**/*.{ts,js}`);
    await client.login(env.BOT_TOKEN);
}

main();
