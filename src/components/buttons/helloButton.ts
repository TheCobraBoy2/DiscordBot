import {
  ButtonInteraction,
  ButtonBuilder,
  ButtonStyle,
  ActionRowBuilder, 
} from "discord.js";

import { MessageFlags} from 'discord-api-types/v10'

export const customId = "hello_button";

export const button = new ActionRowBuilder<ButtonBuilder>().addComponents(
  new ButtonBuilder()
    .setCustomId(customId)
    .setLabel("Say Hello")
    .setStyle(ButtonStyle.Primary)
);

/**
 * Handles the interaction when the hello button is clicked.
 */
export async function execute(interaction: ButtonInteraction) {
  try {
    await interaction.reply({
      content: "Hello! 👋",
      flags: MessageFlags.Ephemeral
    });
  } catch (error) {
    console.error("Button interaction error:", error);
    await interaction.reply({
      content: "Hello! 👋",
      flags: MessageFlags.Ephemeral
    });
  }
}
