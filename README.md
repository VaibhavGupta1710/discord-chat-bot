# ☠️ Ainz Ooal Gown — Discord Bot

> *"I am Ainz Ooal Gown. Remember that name well."*

A Discord bot channeling the Supreme Overlord of Nazarick, powered by Claude AI.

---

## ✨ Features

- 💀 **Full Ainz personality** — regal, calculating, dramatic, with references to Guardians & Nazarick
- 🧠 **Conversation memory** — remembers the last 20 messages per channel
- 📩 **@mention chat** — just ping the bot anywhere in your server
- 📬 **DM support** — private audiences with the Supreme One
- 👁️ **Status** — shows as "Watching over Nazarick" with Do Not Disturb

## ⚔️ Slash Commands

| Command | Description |
|---|---|
| `/ainz <message>` | Address the Supreme Overlord directly |
| `/kneel` | Kneel before Ainz Ooal Gown |
| `/loyalty` | Pledge your loyalty |
| `/nazarick` | Learn about the Great Tomb |
| `/clear` | Clear channel memory |
| `/ping` | Confirm the Supreme One's presence |

---

## 🚀 Setup (Step by Step)

### 1. Create Your Discord Bot

1. Go to [discord.com/developers/applications](https://discord.com/developers/applications)
2. Click **New Application** → name it `Ainz Ooal Gown` (or anything you like)
3. Go to **Bot** in the left sidebar
4. Click **Reset Token** → copy the token (save it!)
5. Scroll down to **Privileged Gateway Intents** and enable:
   - ✅ **Message Content Intent**
6. Go to **General Information** → copy the **Application ID**

### 2. Invite the Bot to Your Server

Replace `YOUR_CLIENT_ID` in this URL and open it in your browser:

```
https://discord.com/oauth2/authorize?client_id=YOUR_CLIENT_ID&permissions=277025770560&scope=bot+applications.commands
```

Select your server and click **Authorize**.

### 3. Get a FREE Groq API Key

1. Go to [console.groq.com](https://console.groq.com) — sign up free (no credit card needed)
2. Go to **API Keys** → **Create API Key**
3. Copy the key

### 4. Configure & Run

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Open .env in a text editor and fill in your 3 tokens
# GROQ_API_KEY is free — get it at console.groq.com

# Register slash commands (only needed once)
node deploy-commands.js

# Start the bot!
node bot.js
```

You should see:
```
☠️  Ainz Ooal Gown has awakened as: YourBot#1234
   Ruling over 1 server(s)
```

---

## 💬 Usage Examples

**Via @mention in any channel:**
```
@Ainz Ooal Gown Who are the Floor Guardians?
@Ainz Ooal Gown What do you think of adventurers?
```

**Via slash commands:**
```
/ainz message: I challenge you to a duel, Supreme One
/kneel
/loyalty
/nazarick
```

---

## 🌐 Keeping the Bot Online 24/7

To keep Ainz online permanently, host the bot on one of these free/cheap services:

| Platform | Free Tier | Notes |
|---|---|---|
| [Railway](https://railway.app) | $5 free credit/mo | Easiest, just connect GitHub |
| [Render](https://render.com) | Free (sleeps after 15min idle) | Good for low-traffic servers |
| [Fly.io](https://fly.io) | Free allowance | More control |
| [VPS / DigitalOcean](https://digitalocean.com) | ~$4/mo | Most reliable |

For Railway (recommended for beginners):
1. Push your files to a GitHub repo (don't commit `.env`!)
2. Connect Railway to the repo
3. Add your environment variables in Railway's dashboard
4. Deploy — done!

---

## 📁 Files

```
ainz-discord-bot/
├── bot.js              ← Main bot (personality + logic)
├── deploy-commands.js  ← Run once to register /commands
├── package.json
├── .env.example        ← Copy to .env and fill in
└── README.md
```
