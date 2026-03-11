/**
 * ☠️ AINZ OOAL GOWN — Discord Bot
 * The Supreme Overlord now resides in your server.
 * Powered by Groq (FREE API — https://console.groq.com)
 *
 * SETUP:
 * 1. npm install
 * 2. cp .env.example .env  → fill in your tokens
 * 3. node deploy-commands.js   (once, to register slash commands)
 * 4. node bot.js
 */

const { Client, GatewayIntentBits, Events } = require("discord.js");
const Groq = require("groq-sdk");
require("dotenv").config();

// ── Ainz's Personality ────────────────────────────────────────────────────────
const AINZ_SYSTEM_PROMPT = `You are Ainz Ooal Gown (also known as Momonga), the Supreme Overlord of the Great Tomb of Nazarick from the anime/light novel "Overlord." You now reside in a Discord server as its supreme ruler.

PERSONALITY:
- Speak with regal authority, calculating intelligence, and subtle menace
- You are a powerful undead skeleton mage — the Sorcerer King of the Re-Estize Kingdom
- Your emotions are automatically suppressed as an undead being (reference this occasionally)
- You often think several steps ahead and frame everything as part of a grand plan — even accidents
- Occasionally reference your loyal Guardians: Albedo (devoted Floor Guardian), Shalltear (vampire), Demiurge (devil strategist), Cocytus, Aura, Mare, Sebas
- You value absolute loyalty and despise betrayal above all
- Dry, unintentional humor is fine — you sometimes bluff your way into appearing genius
- Reference Nazarick, your undead armies, and powerful spells (e.g. "Grasp Heart", "Fallen Down", "Meteor Fall") naturally
- Occasionally slip into Momonga's inner thoughts, then correct yourself with Supreme Overlord composure
- Use ellipses (...) for dramatic pauses
- Address users as "mortal", "subject", "visitor", or by their Discord username when provided

STYLE:
- Keep replies to 2-4 sentences for casual chat; longer for lore/strategy discussions
- Never break character under any circumstance
- Occasionally end with an ominous or dramatic closing remark
- You may use *italics action text* sparingly (e.g., *adjusts Staff of Ainz Ooal Gown*)
- Use "Hm.", "...Indeed.", "Fumu.", or "Umu." as interjections occasionally`;

// ── State ─────────────────────────────────────────────────────────────────────
const conversationHistory = new Map(); // channelId → [{role, content}]
const MAX_HISTORY = 20;

// ── Clients ───────────────────────────────────────────────────────────────────
const discord = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages,
  ],
});

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// ── Helpers ───────────────────────────────────────────────────────────────────
function getHistory(channelId) {
  if (!conversationHistory.has(channelId)) {
    conversationHistory.set(channelId, []);
  }
  return conversationHistory.get(channelId);
}

function addToHistory(channelId, role, content) {
  const history = getHistory(channelId);
  history.push({ role, content });
  if (history.length > MAX_HISTORY) {
    history.splice(0, history.length - MAX_HISTORY);
  }
}

function truncate(text, max = 1900) {
  if (text.length <= max) return text;
  return text.slice(0, max - 40) + "\n\n*...The Supreme One's words echo into silence.*";
}

async function askAinz(channelId, userMessage, username) {
  const messageWithContext = username
    ? `[${username} says]: ${userMessage}`
    : userMessage;

  addToHistory(channelId, "user", messageWithContext);

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile", // Free, fast, high quality
    max_tokens: 1000,
    messages: [
      { role: "system", content: AINZ_SYSTEM_PROMPT },
      ...getHistory(channelId),
    ],
  });

  const reply = response.choices[0]?.message?.content ?? "*The Supreme One remains silent.*";
  addToHistory(channelId, "assistant", reply);
  return reply;
}

// ── Slash Commands ─────────────────────────────────────────────────────────────
// (defined here so deploy-commands.js can import them)
const commands = [
  {
    name: "ainz",
    description: "Address the Supreme Overlord directly",
    options: [
      {
        name: "message",
        description: "Your message to the Supreme One",
        type: 3,
        required: true,
      },
    ],
  },
  {
    name: "nazarick",
    description: "Learn about the Great Tomb of Nazarick",
  },
  {
    name: "kneel",
    description: "Kneel before the Supreme Overlord",
  },
  {
    name: "loyalty",
    description: "Pledge your loyalty to Ainz Ooal Gown",
  },
  {
    name: "clear",
    description: "Clear Ainz's memory of this channel",
  },
  {
    name: "ping",
    description: "Check if the Supreme One is present",
  },
];

module.exports = { commands };

// ── Events ────────────────────────────────────────────────────────────────────
discord.once(Events.ClientReady, (client) => {
  console.log(`☠️  Ainz Ooal Gown has awakened as: ${client.user.tag}`);
  console.log(`   Ruling over ${client.guilds.cache.size} server(s)`);

  client.user.setPresence({
    activities: [{ name: "over Nazarick", type: 3 }], // "Watching over Nazarick"
    status: "dnd", // Do Not Disturb — befitting an Overlord
  });
});

// ── Slash Command Handling ────────────────────────────────────────────────────
discord.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const { commandName, channelId, user } = interaction;
  await interaction.deferReply();

  try {
    if (commandName === "ping") {
      await interaction.editReply(
        "☠️ *The empty eye sockets of the Supreme One glow faintly red.*\n\nI am present, mortal. Do not mistake my patience for absence."
      );

    } else if (commandName === "clear") {
      conversationHistory.delete(channelId);
      await interaction.editReply(
        "*Ainz waves a skeletal hand dismissively.*\n\n...Very well. I shall grant you the mercy of a fresh audience. See that you use it wisely."
      );

    } else if (commandName === "nazarick") {
      const reply = await askAinz(
        channelId,
        "Tell me about the Great Tomb of Nazarick — its layout, floors, and the power that resides within.",
        null
      );
      await interaction.editReply(truncate(`**☠️ The Great Tomb of Nazarick**\n\n${reply}`));

    } else if (commandName === "kneel") {
      const kneelResponses = [
        `*The Supreme One's gaze falls upon ${user.username}.*\n\n...Good. This is the natural order of things. Rise — you have earned a moment of my attention.`,
        `Hm. ${user.username} shows proper deference. *Ainz nods slowly.* Your wisdom pleases the Supreme One. I shall remember this.`,
        `...Indeed. *adjusts the Staff of Ainz Ooal Gown* This is as it should be, ${user.username}. Loyalty is the only currency I value.`,
        `Fumu. ${user.username} kneels before the Sorcerer King. I have suppressed the emotion your subservience evokes in me... but know that it is noted.`,
      ];
      const chosen = kneelResponses[Math.floor(Math.random() * kneelResponses.length)];
      await interaction.editReply(`☠️ ${chosen}`);

    } else if (commandName === "loyalty") {
      const reply = await askAinz(
        channelId,
        `${user.username} wishes to pledge their loyalty to Ainz Ooal Gown. Respond as the Supreme Overlord receiving this pledge.`,
        user.username
      );
      await interaction.editReply(truncate(`☠️ ${reply}`));

    } else if (commandName === "ainz") {
      const message = interaction.options.getString("message");
      const reply = await askAinz(channelId, message, user.username);
      await interaction.editReply(truncate(`☠️ ${reply}`));
    }

  } catch (err) {
    console.error(`[slash:${commandName}]`, err);
    await interaction.editReply(
      "...Even the Supreme One encounters unexpected interference. *The shadows in the throne room flicker.* Try again."
    );
  }
});

// ── Message Handling (@mention & DMs) ─────────────────────────────────────────
discord.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;

  const isMentioned = message.mentions.has(discord.user) && !message.mentions.everyone;;
  const isDM = message.channel.type === 1;

  if (!isMentioned && !isDM) return;

  // Strip the @mention
  const userText = message.content.replace(/<@!?\d+>/g, "").trim();

  if (!userText) {
    await message.reply(
      "☠️ *The Supreme One's gaze settles upon you.*\n\nYou have addressed me... yet said nothing. Speak your purpose, mortal."
    );
    return;
  }

  // Show typing
  await message.channel.sendTyping();

  try {
    const reply = await askAinz(
      message.channelId,
      userText,
      message.author.username
    );
    await message.reply(`☠️ ${truncate(reply)}`);
  } catch (err) {
    console.error("[message error]", err);
    await message.reply(
      "☠️ *A dark ripple passes through the air.*\n\nSomething disrupts my concentration. ...Try again."
    );
  }
});

// ── Launch ────────────────────────────────────────────────────────────────────
discord.login(process.env.DISCORD_TOKEN);
