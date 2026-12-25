const Discord = require("discord.js");

module.exports = {
    name: "call",
    description: "Start a call.",
    args: [],
    aliases: ["c"],
    run: (client, message, args) => {
        const callQueue = client.queue
        const ongoingCalls = client.ongoingCalls
        if(callQueue.author?.id == message.author.id) return message.reply(":x: **You are already in the queue!** Please wait until we find a match, or use **t!hangup** to cancel.");
        if (Object.values(ongoingCalls).find(call => call.user.id == message.author.id)) return message.reply(`:x: **You are already in a call!** **t!hangup** this one to start a new one.`);
        if (Object.values(ongoingCalls).find(call => call.to.id == message.channel.id)) return message.reply(`:x: **There's already a call going on in this channel!** Go to another channel and **t!call**!`)
        if (!callQueue.author) {
            client.queue = {
                author: message.author,
                channel: message.channel
            }
            const embed = new Discord.EmbedBuilder()
                .setTitle(":telephone: | Call queued!")
                .setDescription(`Call started! Finding a match...`)
                .setColor(0xff0000)
                .setTimestamp()

            var msg = message.reply({ embeds: [embed] })

        } else {
            client.ongoingCalls[message.channel.id] = {
                to: callQueue.channel,
                user: message.author,
                replyLog: {}
            }
            client.ongoingCalls[callQueue.channel.id] = {
                to: message.channel,
                user: callQueue.author,
                replyLog: {}
            }

            client.queue = {}

            message.reply(`:telephone: ***${callQueue.author.displayName}* Picked up! Say hi!**`)
            callQueue.channel.send(`:telephone: ***${message.author.displayName}* Picked up! Say hi!**`)
        }
    }
}