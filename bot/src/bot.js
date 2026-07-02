import { Bot, InlineKeyboard } from 'grammy'
import { config, hasValidWebApp } from './config.js'
import { formatMenu } from './menu.js'
import { formatHours, RESTAURANT } from './info.js'

export function createBot() {
  const bot = new Bot(config.botToken)

  // Inline keyboard shown on /start. The "Åbn Zeynos" button is only a WebApp
  // (Mini App) button when a valid https WEBAPP_URL is configured; otherwise we
  // fall back to a normal URL button so the bot still works.
  function homeKeyboard() {
    const kb = new InlineKeyboard()
    if (hasValidWebApp()) {
      kb.webApp('🌯 Åbn Zeynos', config.webAppUrl).row()
    } else if (config.webAppUrl) {
      kb.url('🌯 Åbn Zeynos', config.webAppUrl).row()
    }
    kb.text('📋 Menu', 'show_menu').text('🕒 Åbningstider', 'show_hours')
    return kb
  }

  bot.command('start', async (ctx) => {
    const name = ctx.from?.first_name ? `, ${ctx.from.first_name}` : ''
    const text = [
      `👋 Velkommen til <b>${RESTAURANT.name}</b>${name}!`,
      '',
      'Bestil kebab, saml stempler og spil Herlev Hustle — direkte her i Telegram.',
      '',
      'Tryk på knappen for at åbne appen 👇',
    ].join('\n')
    await ctx.reply(text, { parse_mode: 'HTML', reply_markup: homeKeyboard() })
  })

  bot.command(['menu', 'menukort'], async (ctx) => {
    await ctx.reply(formatMenu(), { parse_mode: 'HTML', reply_markup: homeKeyboard() })
  })

  bot.command(['hours', 'aabningstider', 'tider'], async (ctx) => {
    await ctx.reply(formatHours(), { parse_mode: 'HTML' })
  })

  bot.command(['order', 'bestil'], async (ctx) => {
    if (!config.webAppUrl) {
      await ctx.reply('Bestilling åbner snart — appens URL er ikke konfigureret endnu.')
      return
    }
    await ctx.reply('Åbn appen for at bestille 👇', { reply_markup: homeKeyboard() })
  })

  bot.command('help', async (ctx) => {
    const text = [
      '<b>Kommandoer</b>',
      '/start — velkomst og åbn appen',
      '/menu — se menukortet',
      '/order — bestil i appen',
      '/hours — åbningstider',
      '/help — denne besked',
    ].join('\n')
    await ctx.reply(text, { parse_mode: 'HTML' })
  })

  // Inline button callbacks.
  bot.callbackQuery('show_menu', async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply(formatMenu(), { parse_mode: 'HTML', reply_markup: homeKeyboard() })
  })

  bot.callbackQuery('show_hours', async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply(formatHours(), { parse_mode: 'HTML' })
  })

  // Fallback for any other text.
  bot.on('message:text', async (ctx) => {
    await ctx.reply('Skriv /start for at åbne Zeynos, eller /menu for at se menuen.', {
      reply_markup: homeKeyboard(),
    })
  })

  bot.catch((err) => {
    console.error('[bot] error while handling update', err.error ?? err)
  })

  return bot
}
