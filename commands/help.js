const Discord = require("discord.js");

module.exports = {
    name: "help",
    description: "Get a list of commands, or help about a specific command.",
    args: [{
        name: "command",
        description: "Specify a command to get help about.",
        required: false,
        example: "ping",
    }],
    aliases: ["commands"],
    run: (client, message, args) => {
        const command = client.commands.find(x => x.name == args[0] || x.aliases?.includes(args[0]))
        if (!command) {
            const embed = new Discord.EmbedBuilder()
                .setTitle(":telephone: | Commands")
                .setColor(0xff0000)
                .setTimestamp()

            client.commands.forEach(command => {
                embed.addFields({
                    name: `➤ t!${command.name} ${command.args?.map(arg => arg.required ? `<${arg.name}>` : `[${arg.name}]`).join(" ")}`,
                    value: `├ ${command.description}\n╰ ${command.aliases?.length > 0 ? `\`Command aliases: ${command.aliases.map(x => `t!${x}`).join(" ")}\`` : "`This command has no aliases.`"}`
                })
            })

            message.reply({ embeds: [embed] })
        } else {
            const embed = new Discord.EmbedBuilder()
                .setTitle(`:telephone: | ${command.name} command`)
                .setDescription(`${command.description}\n${command.aliases?.length > 0 ? `\`Command aliases: ${command.aliases.map(x => `t!${x}`).join(" ")}\`` : "`This command has no aliases.`"}`)
                .setColor(0xff0000)
                .setTimestamp()
                if(command.args?.length > 0) embed.addFields({
                    name: ":abcd: | Command arguments",
                    value: `-# [] = optional\n-# <> = required\n${command.args.map(arg => `➤ ${arg.required ? `<${arg.name}>` : `[${arg.name}]`}\n╰ ${arg.description}`).join("\n")}`
                })

                const exampleUsageEmbed = new Discord.EmbedBuilder()
                .setTitle(":abcd: | Example usage")
                .setDescription(`\`\`\`\nt!${command.name} ${command.args?.map(x=>x.example).join(" ")}\`\`\``)
                .setColor(0xff0000)

            message.reply({ embeds: [embed, exampleUsageEmbed] })
        }
    }
}