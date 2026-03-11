/**
 * Run this ONCE to register Ainz's slash commands with Discord:
 *   node deploy-commands.js
 */

const { REST, Routes } = require("discord.js");
const { commands } = require("./bot");
require("dotenv").config();

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log("☠️  Registering the Supreme One's commands...");
    await rest.put(
      Routes.applicationCommands(process.env.DISCORD_CLIENT_ID),
      { body: commands }
    );
    console.log("✅ Commands of Ainz Ooal Gown have been registered!");
  } catch (err) {
    console.error("❌ The ritual failed:", err);
  }
})();
