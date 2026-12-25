const fs = require("fs");

module.exports = (client) => {
    const commands = fs.readdirSync("./commands").filter(file => file.endsWith(".js") && file != "index.js")

    commands.forEach(command => {
        const data = require(`./${command}`)
        client.commands.push(data)
    })
}