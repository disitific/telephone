const Discord = require("discord.js")

module.exports = {
    event: "MessageCreate",
    run: async (client, message) => {
        const config = client.config

        if (message.author.bot) return;

        const ongoingCalls = client.ongoingCalls
        if (ongoingCalls[message.channel.id]) {
            const call = ongoingCalls[message.channel.id]
            const throughputMessage = message.content.length > 2048 ? message.content.slice(0, 1024) : message.content
            let throughputAttachmentsMessage = ""
            let messageMethod = {type: "send"}
            if(message.attachments.size > 0) throughputAttachmentsMessage = `:frame_photo: Message attachment(s):\n${[...message.attachments].map(([key, value], index) => value.url).filter((x, index) => index < 4).join("\n")}`
            if (message.reference) {
                const repliedMessage = await message.fetchReference().catch(e => { })
                const originalMessage = client.ongoingCalls[message.channel.id].replyLog[repliedMessage.id]
                if (repliedMessage.author.id == client.user.id && originalMessage?.originalMessage) messageMethod = {type: "reply", originalMessage}
            }
            
            const botMessage = messageMethod.type == "send" ? await call.to.send(`:telephone: **${message.author.displayName}**: ${throughputMessage}`) : await messageMethod.originalMessage.originalMessage.reply(`:telephone: **${message.author.displayName}**: ${throughputMessage}`)
            let botAttachmentMessage;
            if(throughputAttachmentsMessage.length>0) {
                 botAttachmentMessage = await call.to.send(throughputAttachmentsMessage)
                 client.ongoingCalls[message.channel.id].replyLog[botAttachmentMessage.id] = { originalMessage: message }
                 client.ongoingCalls[client.ongoingCalls[message.channel.id].to.id].replyLog[botAttachmentMessage.id] = { originalMessage: message }
            }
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