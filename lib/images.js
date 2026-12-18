const Telegram = require('telegraf/telegram');
const telegram = new Telegram(process.env.TELEGRAM_BOT_TOKEN);
const url = 'https://bakasinji.herokuapp.com';

module.exports = {
    sendImage: (ctx, imageUrl) => {
        telegram.sendPhoto(ctx.message.chat.id, url + imageUrl)
    }
}