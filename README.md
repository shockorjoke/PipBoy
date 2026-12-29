# Pip-Boy Discord Bot

A Fallout-themed AI Discord assistant built with Node.js (`discord.js`) and a multi-provider free AI fallback architecture (Google Gemini, Groq, and OpenRouter). Built step-by-step with AI assistance as a learning project.

## Features
- **Multi-AI Fallback & Cooldowns:** Automatically switches between Google Gemini, Groq, and OpenRouter if a provider hits rate limits (`HTTP 429`).
- **Channel Context Memory:** Remembers recent messages per channel using a rolling window.
- **Commands:**
  - `!ping` — Check if Pip-Boy is online.
  - `!ask <question>` — Ask Pip-Boy anything.

## Setup
1. Run `npm install`
2. Create a `.env` file with `DISCORD_TOKEN`, `GEMINI_KEY`, `GROQ_KEY`, and `OPENROUTER_KEY`
3. Start the bot with `node pipboy.js`

## Future Roadmap
- [ ] Add Discord `/slash` commands
- [ ] Build small chat mini-games (e.g., Vault trivia, dice/luck rolls, number guessing)
- [ ] Connect external gaming/utility APIs (learning REST APIs & JSON)
- [ ] Explore Java fundamentals & app backend concepts
