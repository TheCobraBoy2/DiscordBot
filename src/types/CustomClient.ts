import { Client, Collection, ChatInputCommandInteraction } from 'discord.js';

export interface Command {
  data: {
    name: string;
    description: string;
  };
  execute: (interaction: ChatInputCommandInteraction) => Promise<void>;
}

// Extending the Client class to include a 'commands' collection
export interface CustomClient extends Client {
  commands: Collection<string, Command>;
}
