const Discord = require("discord.js")

module.exports = {
    event: "MessageCreate",
    run: async (client, message) => {
        const config = client.config

        if (message.author.bot) return;

        const ongoingCalls = client.ongoingCalls
        if (ongoingCalls[message.channel.id]) {
            const call = ongoingCalls[message.channel.id]

            if (message.reference) {
                const repliedMessage = await message.fetchReference().catch(e => { })
                const originalMessage = client.ongoingCalls[message.channel.id].replyLog[repliedMessage.id]
                if (repliedMessage.author.id == client.user.id && originalMessage?.originalMessage) {
                    const botMessage = await originalMessage.originalMessage.reply(`:telephone: **${message.author.displayName}**: ${message.content}`)
                    client.ongoingCalls[message.channel.id].replyLog[botMessage.id] = { originalMessage: message }
                    client.ongoingCalls[client.ongoingCalls[message.channel.id].to.id].replyLog[botMessage.id] = { originalMessage: message }
                    return;
                }
            }

            const botMessage = await call.to.send(`:telephone: **${message.author.displayName}**: ${message.content}`)
            client.ongoingCalls[message.channel.id].replyLog[botMessage.id] = { originalMessage: message }
            client.ongoingCalls[client.ongoingCalls[message.channel.id].to.id].replyLog[botMessage.id] = { originalMessage: message }
        }

        if (!message.content.startsWith(config.prefix)) return;

        const args = message.content.split(/ +/g)
        const cmd = args.shift().slice(config.prefix.length).trim().toLowerCase()

        const command = client.commands.find(x => x.name == cmd || x.aliases?.includes(cmd))
        if (command) command.run(client, message, args)
    }
}