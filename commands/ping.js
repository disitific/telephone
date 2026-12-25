const Discord = require("discord.js");

module.exports = {
    name: "ping",
    description: "Test the latency of the bot.",
    args: [],
    aliases: ["p"],
    run: (client, message, args) => {
        const embed = new Discord.EmbedBuilder()
        .setTitle(":satellite: | Latency information")
        .setDescription(`It took me \`${Date.now() - message.createdTimestamp}\`ms. to reply to your message.`)
        .setColor(0xff0000)
        .setTimestamp()

        message.reply({ embeds: [embed] })
    }
}