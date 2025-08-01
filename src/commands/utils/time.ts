import { SlashCommandBuilder, ChatInputCommandInteraction } from 'discord.js';

export const data = new SlashCommandBuilder()
  .setName('time')
  .setDescription('Replies with the current server time.');

export async function execute(interaction: ChatInputCommandInteraction) {
  const now = new Date();
  const timeString = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  await interaction.reply(`🕒 The current server time is **${timeString}**`);
}