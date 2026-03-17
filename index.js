const {
  Client,
  GatewayIntentBits,
  Partials,
  ActivityType,
  EmbedBuilder
} = require('discord.js');

const config = require('./config.js');

// ✅ PASTE YOUR TOKEN HERE AS A STRING (WITH QUOTES)
const TOKEN = 'MTM2ODUxMzMwNzA2MDg2NzEwNA.GTWs07.FRrJkGamQaZZjaumRqGMAMr2ixNoHoPz2MMVks'

// Check if token exists
if (!TOKEN) {
  console.error("❌ ERROR: Discord bot token is missing!");
  process.exit(1);
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ],
  partials: [Partials.Channel, Partials.GuildMember]
});

// Bot online
client.once('ready', () => {
  console.log(`✅ Bot is online as ${client.user.tag}`);

  const statuses = [
    { name: 'Members 👤', type: ActivityType.Watching },
    { name: 'Vinna Stream ', type: ActivityType.Watching },
    { name: 'Discord', type: ActivityType.Watching }
  ];

  let index = 0;
  setInterval(() => {
    client.user.setActivity(statuses[index]);
    index = (index + 1) % statuses.length;
  }, 10000);
});

// Welcome message
client.on('guildMemberAdd', async (member) => {
  const embed = new EmbedBuilder()
    .setColor('#3498db')
    .setTitle('🩵 Welcome to The V Gang!')
    .setDescription(`Hey ${member}, welcome to **Gang Of V**!\n\n🌟 We’re thrilled to have you here!\n\n📋 Read the rules in <#${config.welcomeChannelId}>.\n\nEnjoy your stay and follow the rules 🩵`)
    .setImage('https://media.discordapp.net/attachments/1374795395930263632/1406365227318251621/Black_Blue_New_York_City_Minimalist_Desktop_Wallpaper_23.png?ex=68a2332f&is=68a0e1af&hm=5461ef89f943b8cac94e9e7732bbe59024ecef26d7c30298e9135fe359ef73c9&=&format=webp&quality=lossless&width=550&height=309')
    .setFooter({ text: 'Powered By The V Gang' });

  try {
    const channel = await member.guild.channels.fetch(config.welcomeChannelId);
    if (channel) {
      await channel.send({ content: `Welcome ${member}!`, embeds: [embed] });
    } else {
      console.error('❌ Welcome channel not found!');
    }
  } catch (error) {
    console.error(`[WELCOME ERROR] Failed to send welcome message: ${error.message}`);
  }
});

// Global error handler
process.on('unhandledRejection', (reason) => {
  console.error('💥 Unhandled Promise Rejection:', reason);
});

// Login to Discord using the TOKEN variable
client.login('MTM2ODUxMzMwNzA2MDg2NzEwNA.GTWs07.FRrJkGamQaZZjaumRqGMAMr2ixNoHoPz2MMVks')