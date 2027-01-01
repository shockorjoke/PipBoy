// Load .env variables at the very top
require('dotenv').config();

//import classes from discord.js
const { Client, GatewayIntentBits, Events, MembershipScreeningFieldType, ActivityType } = require('discord.js');

// import agent AI
const { askAI } = require('./ai.js');



//create bot client and  declare what events it needs
const client = new Client({
  intents:[
    GatewayIntentBits.Guilds, //what server/channel exits
    GatewayIntentBits.GuildMessages, //notify when a messenge is sent in a server channel
    GatewayIntentBits.MessageContent //require to read actuale message text
  ]
});

// Listen for events and log in
client.once(Events.ClientReady, (readyClient) => {
  readyClient.user.setActivity('"ask <question>' , {type: ActivityType.Listening});
  console.log(`Pip-Boy is online as ${readyClient.user.tag}!`)
});


//AI Reading chat and react
client.on(Events.MessageCreate, async (message) => { 
  //ignore messages from bot
  if (message.author.bot) return

  //check if on
  if (message.content === '!ping') {
    message.reply('Pip-Boy online!')
  }

  //check if !help
  if (message.content === '!help') {
    const helpTexts = [
      '**Pip-Boy 3600 Availble Commands:**',
      '• `!ping` — Check if Pip-Boy is online',
      '• `!ask <question>` — Ask the AI (remembers recent channel chat)',
      '• `!help` — Show this command list'
      // TODO addd command list
    ].join('\n');
    return message.reply(helpTexts)
  }

  //check if '!ask'
  if (message.content.startsWith('!ask')) {
    const promt = message.content.slice(4) // read content after !ask

    // wait for ask from user and respon from ai
    await message.channel.sendTyping();
    const aiReply = await askAI(promt);

    // only allow shorter as 2000 characters 
    const safeReply = aiReply.length > 2000 ? aiReply.slice(0, 1990) + "..." : aiReply;
    await message.reply(safeReply);

  }
  

});

//React to /command 
client.on(Events.InteractionCreate, async (interaction) => {
  //if not a slash /command ignore
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "hello") {
    await interaction.reply('HEY there , this need to be more commands')
  }
  // TODO: youtube, play minigame, usw

})


//Welcome new Member
client.on(Events.GuildMemberAdd, (member) => {
  //Find channel name "general"
  const channel = member.guild.channels.cache.find(ch.name === 'general');
    if (channel) {
      channel.send(`Welcome to WasteLand, ${member}`);
    }
});

// Bot logs unexpected error instead of shutting down
process.on('unhandledRejection', (err) => console.error('Unhandled Rejection:', err));
process.on('uncaughtException', (err) => console.error('Uncaught Exception:', err));

// 2. Setup: Load Node's built-in web tools and get Render's assigned network port
// load web tool for create webserver, secure web request and Port
const http = require('http');
const https = require('https');
const PORT = process.env.PORT || 3000;

// respond with "200 OK" when UptimeRobot or a browser visits render url 
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' }); //  the server is healthy (200), erwartet ein plain text
  res.end('Pip-Boy is alive!');                         // send plain text message and finish response
}).listen(PORT, '0.0.0.0', () => {                      // Bind to 0.0.0.0 so Render's router can reach it
  console.log(`Health server listening on port ${PORT}`);
});

// self visit render url every 10 min to prevent sleep from free render 
setInterval(() => {
  https.get('https://pipboy-8jwo.onrender.com', (res) => { // Send GET request to render url
    console.log(`Self-ping status: ${res.statusCode}`);    // Log "200" in Render to confirm it worked
  }).on('error', (err) => console.error('Self-ping error:', err.message)); // Catch any network hiccup safely
}, 10 * 60 * 1000); 


client.login(process.env.DISCORD_TOKEN);

