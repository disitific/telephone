module.exports = {
    event: "TypingStart",
    run: (client, typing) => {
        if(typing.user.bot) return;
        const ongoingCalls = client.ongoingCalls
        if(ongoingCalls[typing.channel.id]) {
            const call = ongoingCalls[typing.channel.id]
            call.to.sendTyping()
        }
    }
}