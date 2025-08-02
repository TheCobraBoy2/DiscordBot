import { REST, Routes } from "discord.js";
import dotenv from "dotenv";
import { loadCommands } from "./utils/loadCommands";
import { LogType, log } from "./utils/logger";
import path from "path";

dotenv.config();

const TOKEN = process.env.TOKEN;
const CLIENT_ID = process.env.CLIENT;
const GUILD_ID = process.env.GUILD_ID;

if (!TOKEN || !CLIENT_ID) {
  throw new Error("Missing TOKEN or CLIENT_ID in .env");
}
const commandsDir = path.join(__dirname, "commands");
const rest = new REST({ version: "10" }).setToken(TOKEN);

async () => {
  const commands = await loadCommands(commandsDir);
  const slashCommands = commands.map((cmd) => cmd.data.toJSON());
  const reset = process.argv.includes('--reset');

  try {
    if (reset) {
      if (reset) {
        // Wipe global and guild commands
        await rest.put(Routes.applicationCommands(CLIENT_ID), { body: [] });
        if (GUILD_ID) {
          await rest.put(Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID), {
            body: [],
          });
        }
        log("Commands wiped.", LogType.SUCCESS);
      }
    }

    log("Refreshing application (/) commands...", LogType.INFO);
    await rest.put(Routes.applicationCommands(CLIENT_ID), {
      body: slashCommands,
    });
    log("Successfully refreshed.", LogType.SUCCESS);
  } catch (error) {
    log(error, LogType.ERROR);
  }
};
