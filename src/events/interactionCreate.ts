import { ChatInputCommandInteraction } from 'discord.js';
import type { Interaction } from 'discord.js';
import type { CustomClient } from '../types/CustomClient';
import { customId as helloButtonId, execute as helloButtonExecute } from '../components/buttons/helloButton';

export const name = 'interactionCreate';
export const once = false;

export async function execute(interaction: Interaction, client: CustomClient) {
  if (interaction.isButton()) {
    if (interaction.customId === helloButtonId) {
      return helloButtonExecute(interaction);
    }
  }
  
  if (interaction.isChatInputCommand()) {
    const command = client.commands.get(interaction.commandName);

    if (!command) {
      await interaction.reply({
        content: 'This command does not exist.',
        ephemeral: true
      });
      return;
    }

    try {
      await command.execute(interaction as ChatInputCommandInteraction);
    } catch (error) {
      console.error(error);
      await interaction.reply({
        content: 'There was an error while executing this command!',
        ephemeral: true
      });
    }
  }
}
