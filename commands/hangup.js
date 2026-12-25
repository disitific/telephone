const Discord = require("discord.js");

module.exports = {
    name: "hangup",
    description: "Hang up a call or cancel a match request.",
    args: [],
    aliases: ["h"],
    run: (client, message, args) => {
        const queue = client.queue
        const ongoingCalls = client.ongoingCalls
        if(queue.channel?.id == message.channel.id || queue.author?.id == message.author.id) {
            client.queue = {}
            message.reply("**:telephone: Call hung up.**")
        } else if (Object.values(ongoingCalls).find(call => call.to.id == message.channel.id) || Object.values(ongoingCalls).find(call => call.user.id == message.author.id)) {
            const call = Object.values(ongoingCalls).find(call => call.user.id == message.author.id)
            const recipientCall = ongoingCalls[call.to.id]

            delete client.ongoingCalls[call.to.id]
            delete client.ongoingCalls[recipientCall.to.id]

            message.reply(":telephone: **Call hung up.**")
            call.to.send(":telephone: **Call hung up by the other side.**")
        } else {
            message.reply(":x: No calls were found!")
        }
    }
}