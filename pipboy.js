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



client.login(process.env.DISCORD_TOKEN)

// ping Render host
const http = require('http');
const PORT = process.env.PORT || 3000;

http.createServer((req, res) => {
  res.writeHead(200);
  res.end('Pip-Boy is alive!');
}).listen(PORT, () => {
  console.log(`Health server listening on port ${PORT}`);
});