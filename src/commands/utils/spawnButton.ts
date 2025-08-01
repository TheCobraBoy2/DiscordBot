import { SlashCommandBuilder, ChatInputCommandInteraction } from 'discord.js';
import { button } from '../../components/buttons/helloButton.js';

export const data = new SlashCommandBuilder()
  .setName('spawnbutton')
  .setDescription('Sends a message with a Hello Button.');

export async function execute(interaction: ChatInputCommandInteraction) {
  await interaction.reply({
    content: 'Click the button below!',
    components: [button],
  });
}