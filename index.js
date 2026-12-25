const { Client, GatewayIntentBits, Events } = require('discord.js');
const config = require("./config.json")
const commands = require("./commands")
const events = require("./events")

const client = new Client({
    intents: Object.values(GatewayIntentBits)
});


client.commands = []
client.config = config
client.queue = {}
client.ongoingCalls = {}

client.once(Events.ClientReady, () => {
    console.log(`Logged in as ${client.user.tag}`);
    commands(client)
    events(client)
});



client.login(config.token);
