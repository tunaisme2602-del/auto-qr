require("dotenv").config();

const {
Client,
GatewayIntentBits,
EmbedBuilder,
ActionRowBuilder,
ButtonBuilder,
ButtonStyle
} = require("discord.js");

const client = new Client({
intents: [
GatewayIntentBits.Guilds,
GatewayIntentBits.GuildMessages,
GatewayIntentBits.MessageContent
]
});

const prefix = "!";

client.once("ready", () => {
console.log(`Bot online: ${client.user.tag}`);
});

function formatMoney(money){
return Number(money.replace(/[^0-9]/g,""));
}

client.on("messageCreate", async (message) => {

if(message.author.bot) return;
if(!message.content.startsWith(prefix)) return;

const args = message.content.slice(prefix.length).trim().split(/ +/);
const cmd = args.shift().toLowerCase();

if(cmd === "at"){

let rawAmount = args[0];
let note = args.slice(1).join(" ");

if(!rawAmount) return message.reply("Nhập số tiền");

const amount = formatMoney(rawAmount);

const qr = `https://img.vietqr.io/image/${process.env.BANK}-${process.env.STK}-compact2.png?amount=${amount}&addInfo=${encodeURIComponent(note)}&accountName=${encodeURIComponent(process.env.TEN)}`;

const embed = new EmbedBuilder()
.setTitle("💳 Thanh toán chuyển khoản")
.setDescription(`
**Ngân hàng:** ${process.env.BANK.toUpperCase()}
**STK:** ${process.env.STK}

**Số tiền:** ${amount.toLocaleString("vi-VN")}đ
**Nội dung:** ${note}
`)
.setImage(qr)
.setColor("Green");

const row = new ActionRowBuilder().addComponents(

new ButtonBuilder()
.setLabel("Mở QR")
.setStyle(ButtonStyle.Link)
.setURL(qr),

new ButtonBuilder()
.setLabel("Copy nội dung")
.setStyle(ButtonStyle.Secondary)
.setCustomId("copy")
);

await message.channel.send({
embeds:[embed],
components:[row]
});

message.delete().catch(()=>{});
}

});

client.on("interactionCreate", async interaction => {

if(!interaction.isButton()) return;

if(interaction.customId === "copy"){

await interaction.reply({
content:"📋 Nội dung đã copy:\n```Chuyen khoan thanh toan```",
ephemeral:true
});

}

});

client.login(process.env.TOKEN);    