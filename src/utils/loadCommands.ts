import path from 'path';
import { readdirSync, statSync } from 'fs';
import { ChatInputCommandInteraction, SlashCommandBuilder } from 'discord.js'

export interface Command {
  data: SlashCommandBuilder;
  execute: (interaction: ChatInputCommandInteraction) => Promise<void>;
}

export async function loadCommands(
  dir: string,
  maxDepth: number = 1,
  currentDepth: number = 0
): Promise<any[]> {
  const files = readdirSync(dir);
  const commands: any[] = [];

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = statSync(fullPath);

    if (stat.isDirectory()) {
      if (currentDepth < maxDepth) {
        const subCommands = await loadCommands(fullPath, maxDepth, currentDepth + 1);
        commands.push(...subCommands);
      }
    } else if (file.endsWith('.ts') || file.endsWith('.js')) {
      const command = await import(fullPath);
      if (command.data && command.execute) {
        commands.push(command);
      }
    }
  }

  return commands;
}