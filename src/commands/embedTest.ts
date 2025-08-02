import { ChatInputCommandInteraction, SlashCommandBuilder, EmbedBuilder } from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("embedtest")
  .setDescription("Replies with an embed!");

export async function execute(interaction: ChatInputCommandInteraction) {
    const e = new EmbedBuilder().setTitle('Test Embed')
        .setDescription('This is an embed message.')
        .setColor(0x0099ff)
        .setTimestamp()
        .setFooter({ text: 'This is a footer'});
    await interaction.reply({embeds: [e]});
}