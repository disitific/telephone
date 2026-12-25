const fs = require("fs");
const Discord = require("discord.js")

module.exports = (client) => {
    const events = fs.readdirSync("./events").filter(file => file.endsWith(".js") && file != "index.js")

    events.forEach(event => {
        const data = require(`./${event}`)
        client.on(Discord.Events[data.event], (...args) => data.run(client, ...args))
    })
}