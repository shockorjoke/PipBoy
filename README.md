# Pip-Boy Discord Bot

A Fallout-themed AI Discord assistant built with Node.js (`discord.js`) and a multi-provider free AI fallback architecture (Google Gemini, Groq, and OpenRouter). Built step-by-step with AI assistance as a learning project, deployed 24/7 in the cloud.

## Live Architecture & Features
- **Multi-AI Fallback & Cooldowns:** Automatically chains **Google Gemini** (`gemini-3.5-flash-lite`), **Groq** (`openai/gpt-oss-120b`), and **OpenRouter** (`google/gemma-4-31b-it:free`) via a single OpenAI-compatible `fetch()` loop with 60-second failure cooldowns.
- **Rolling Channel Memory:** Remembers recent conversation context per channel using a `Map()` capped with `.slice(-12)` so memory never bloats.
- **24/7 Cloud Hosting:** Auto-deploys from GitHub to **Render** (Frankfurt) with a built-in HTTP health server monitored every 5 minutes by **UptimeRobot**.
- **Commands:**
  - `!ping` — Check if Pip-Boy is online.
  - `!ask <question>` — Ask Pip-Boy anything.

## Project Structure
- `pipboy.js` — Main Discord client (`discord.js` v14), message listeners, and HTTP health check server.
- `ai.js` — Multi-provider AI fallback engine, cooldown tracker, and rolling channel history.
- `.env` — Local secret keys (`DISCORD_TOKEN`, `GEMINI_KEY`, `GROQ_KEY`, `OPENROUTER_KEY`) — ignored by Git.

## Local Setup
1. Clone the repository and run `npm install`
2. Create a `.env` file with `DISCORD_TOKEN`, `GEMINI_KEY`, `GROQ_KEY`, and `OPENROUTER_KEY`
3. Start the bot locally with `node pipboy.js` *(make sure the cloud instance is paused if testing locally with the same token)*


## Roadmap
- [X] Deploy 24/7 in the cloud (GitHub + Render + UptimeRobot)
- [X] Add multi AI when limit reach
- [X] Add multi-user display names (`User: prompt`) and a 10-second per-user anti-spam cooldown
- [ ] Add Discord `/slash` commands
- [ ] Build small chat mini-games (e.g., Vault trivia, S.P.E.C.I.A.L. luck rolls, number guessing)
- [ ] Connect external gaming/utility APIs (learning REST APIs & JSON)
- [ ] Explore Java fundamentals & app backend concepts
