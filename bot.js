require('dotenv').config()
const TelegramBot = require('node-telegram-bot-api')

const token = process.env.TELEGRAM_BOT_TOKEN
const bot = new TelegramBot(token, { polling: true })

const userDays = new Map()

function getCurrentMonth() {
  const now = new Date()
  return {
    year: now.getFullYear(),
    month: now.getMonth()
  }
}

function buildCalendar(userId) {
  const { year, month } = getCurrentMonth()
  const selected = userDays.get(userId) || new Set()

  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstDay = new Date(year, month, 1).getDay() || 7

  const keyboard = []

  keyboard.push([
    {
      text: new Date(year, month).toLocaleString('de-DE', {
        month: 'long',
        year: 'numeric'
      }),
      callback_data: 'ignore'
    }
  ])

  keyboard.push(
    ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']
      .map(d => ({ text: d, callback_data: 'ignore' }))
  )

  const cells = []

  for (let i = 1; i < firstDay; i++) {
    cells.push({ text: ' ', callback_data: 'ignore' })
  }

  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({
      text: selected.has(day) ? `❗ ${day}` : `${day}`,
      callback_data: `day_${day}`
    })
  }

  while (cells.length % 7 !== 0) {
    cells.push({ text: ' ', callback_data: 'ignore' })
  }

  for (let i = 0; i < cells.length; i += 7) {
    keyboard.push(cells.slice(i, i + 7))
  }

  keyboard.push([{ text: 'Abbrechen', callback_data: 'cancel' }])

  return {
    text: 'Liefertage:',
    reply_markup: { inline_keyboard: keyboard }
  }
}

bot.onText(/\/start/, msg => {
  console.log(`[${new Date().toISOString()}] User ${msg.from.id} started the bot`)
  bot.sendMessage(msg.chat.id, 'Drücke die Taste im Menü', {
    reply_markup: {
      keyboard: [[{ text: '/start' }, { text: 'Liefertage auswählen' }]],
      resize_keyboard: true
    }
  })
})

bot.on('message', msg => {
  console.log(`[${new Date().toISOString()}] User ${msg.from.id} sent message: ${msg.text}`)

  if (msg.text === 'Liefertage auswählen') {
    if (!userDays.has(msg.from.id)) {
      userDays.set(msg.from.id, new Set())
    }

    const calendar = buildCalendar(msg.from.id)

    bot.sendMessage(
      msg.chat.id,
      calendar.text,
      calendar
    )

    console.log(`[${new Date().toISOString()}] Sent calendar to user ${msg.from.id}`)
  }
})

bot.on('callback_query', query => {
  const { data, from, message } = query
  const userId = from.id

  console.log(`[${new Date().toISOString()}] User ${userId} clicked: ${data}`)

  if (data === 'ignore') {
    return bot.answerCallbackQuery(query.id)
  }

  if (data === 'cancel') {
    bot.editMessageText('Abgebrochen', {
      chat_id: message.chat.id,
      message_id: message.message_id
    })
    console.log(`[${new Date().toISOString()}] User ${userId} canceled selection`)
    return
  }

  if (data.startsWith('day_')) {
    const day = Number(data.split('_')[1])
    const selected = userDays.get(userId) || new Set()

    selected.has(day) ? selected.delete(day) : selected.add(day)
    userDays.set(userId, selected)

    const calendar = buildCalendar(userId)

    bot.editMessageText(calendar.text, {
      chat_id: message.chat.id,
      message_id: message.message_id,
      reply_markup: calendar.reply_markup
    })

    bot.answerCallbackQuery(query.id)
    console.log(
      `[${new Date().toISOString()}] User ${userId} selected days: ${[...selected].join(', ')}`
    )
  }
})