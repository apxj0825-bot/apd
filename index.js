
require("dotenv").config();

const { Telegraf } = require("telegraf");
const { message } = require("telegraf/filters");
const OpenAI = require("openai");
const fs = require("fs-extra");
const pdfParse = require("pdf-parse");
const axios = require("axios");
const path = require("path");
const express = require("express");

const app = express();
app.get('/', (req, res) => {
  res.send('Bot Running');
});

app.listen(3000, () => {
  console.log('Server Started');
});

const bot = new Telegraf(process.env.BOT_TOKEN);

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

fs.ensureDirSync("temp");

bot.start((ctx) => {
  ctx.reply("هلا بيك 👋\nارسل رسالة او صورة او PDF");
});

bot.on(message("text"), async (ctx) => {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: ctx.message.text }],
    });

    ctx.reply(completion.choices[0].message.content);
  } catch (e) {
    ctx.reply("خطأ");
  }
});

bot.launch();
console.log("Bot Started");
