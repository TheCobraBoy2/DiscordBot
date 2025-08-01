import { Client, Collection, GatewayIntentBits } from 'discord.js';
import dotenv from 'dotenv';
import { loadCommands } from './utils/loadCommands.js';
import { REST, Routes } from 'discord.js';
import path from 'path';
import fs from 'fs';

dotenv.config();

const TOKEN = process.env.TOKEN!;
const CLIENT_ID = process.env.CLIENT_ID!;
const GUILD_ID = process.env.GUILD_ID;

interface CustomClient extends Client {
  commands: Collection<string, any>;
}

const client: CustomClient = new Client({ intents: [GatewayIntentBits.Guilds] }) as CustomClient;
client.commands = new Collection();

// Deploy commands function
async function deployCommands() {
  const rest = new REST({ version: '10' }).setToken(TOKEN);

  const commands = await loadCommands(path.join(__dirname, 'commands'));
  const slashCommands = commands.map(cmd => cmd.data.toJSON());

  try {
    console.log('Started refreshing application (/) commands.');

    if (GUILD_ID) {
      await rest.put(Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID), {
        body: slashCommands,
      });
      console.log('Successfully reloaded guild (/) commands.');
    } else {
      await rest.put(Routes.applicationCommands(CLIENT_ID), {
        body: slashCommands,
      });
      console.log('Successfully reloaded global (/) commands.');
    }
  } catch (error) {
    console.error('Error deploying commands:', error);
  }
}

// Load and register commands
async function loadAndRegisterCommands() {
  const commands = await loadCommands(path.join(__dirname, 'commands'));
  for (const command of commands) {
    client.commands.set(command.data.name, command);
  }
}

// Load Events
async function loadEvents() {
  const eventsPath = path.join(__dirname, 'events');
  const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.ts'));

  for (const file of eventFiles) {
    const filePath = path.join(eventsPath, file);
    const event = await import(filePath);
    if (event.once) {
      client.once(event.name, (...args) => event.execute(...args, client));
    } else {
      client.on(event.name, (...args) => event.execute(...args, client));
    }
  }
}

// Main bot start function
(async () => {
  // Deploy commands and load events before logging in
  await deployCommands();
  await loadAndRegisterCommands();
  await loadEvents();

  // Start the bot
  client.login(TOKEN);
})();