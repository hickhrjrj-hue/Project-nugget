const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// UPDATED FOR CLOUD HOSTING: Added headless browser arguments
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        args: [
            '--no-sandbox', 
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-gpu'
        ]
    }
});

client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true });
    console.log('Scan the QR code above!');
});

client.on('ready', () => {
    console.log('Your WhatsApp Bot is ready!');
});

client.on('message', async (msg) => {
    // If you send a message to yourself, this makes the bot look at it
    const isMe = msg.fromMe;
    
    // Normalise the text to lowercase
    const incomingText = msg.body.toLowerCase();

    // Command: .menu
    if (incomingText === '.menu') {
        const menuText = 
`🤖 *Welcome to the Bot Menu created by the nugget lord!* 🤖

Here are the commands you can use:
👉 *hi*
👉 *.nugget NUGGETS ARE THE BEST*
👉 *!ping*

_Type any command exactly as shown above!_`;
        
        await msg.reply(menuText);
    }

    // Command: !ping
    if (incomingText === '!ping') {
        await msg.reply('pong!');
    }
    
    // Command: hi or hello
    if (incomingText === 'hi' || incomingText === 'hello') {
        await msg.reply('The Nugget lord is here');
    }

    // Command: .nugget (Triggers even if they add extra text)
    if (incomingText.startsWith('.nugget')) {
        await msg.reply('NUGGETS ARE THE BEST!');
    }
});

// This handles messages that YOU send from your own phone
client.on('message_create', async (msg) => {
    // Only trigger if you are sending the message to yourself (your own chat)
    if (msg.fromMe && msg.to === msg.from) {
        const incomingText = msg.body.toLowerCase();

        if (incomingText === '.menu') {
            await msg.reply('🤖 *Self-Chat Menu!* 🤖\n\nCommands work here too:\n👉 *hi*\n👉 *!ping*\n👉 *.nugget*');
        }
        if (incomingText === '!ping') {
            await msg.reply('pong! (self-test)');
        }
        if (incomingText === 'hi' || incomingText === 'hello') {
            await msg.reply('MASTER');
        }
        if (incomingText.startsWith('.nugget')) {
            await msg.reply('REBUILD THE NUGGET ARMY');
        }
    }
});

client.initialize();
