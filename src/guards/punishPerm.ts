/*
 Permissão para banir alguém
*/
import { PermissionFlagsBits, type ChatInputCommandInteraction } from 'discord.js';
import type { GuardFunction } from 'discordx';

import { res } from '#utils';

export const BanPerm: GuardFunction<ChatInputCommandInteraction> = async (interaction, _client, next) => {
    if (
        !interaction.memberPermissions?.has(PermissionFlagsBits.BanMembers) &&
        !interaction.memberPermissions?.has(PermissionFlagsBits.Administrator)
    ) {
        await interaction.reply(res.red('Você não tem permissões de banir um membro.'));
        return;
    }
    await next();
};

export const KickPerm: GuardFunction<ChatInputCommandInteraction> = async (interaction, _client, next) => {
    if (
        !interaction.memberPermissions?.has(PermissionFlagsBits.KickMembers) &&
        !interaction.memberPermissions?.has(PermissionFlagsBits.Administrator)
    ) {
        await interaction.reply(res.red('Você não tem permissões de expulsar um membro.'));
        return;
    }
    await next();
};

export const TimeoutPerm: GuardFunction<ChatInputCommandInteraction> = async (interaction, _client, next) => {
    if (
        !interaction.memberPermissions?.has(PermissionFlagsBits.ModerateMembers) &&
        !interaction.memberPermissions?.has(PermissionFlagsBits.Administrator)
    ) {
        await interaction.reply(res.red('Você não tem permissões de castigar um membro.'));
        return;
    }
    await next();
};
