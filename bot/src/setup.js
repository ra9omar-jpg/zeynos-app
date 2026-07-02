// One-time configuration for the bot: registers the slash-command list and,
// if a valid WEBAPP_URL is set, wires the chat "menu button" to open the
// Zeynos Mini App. Run with: npm run setup
import { Bot } from 'grammy'
import { config, hasValidWebApp } from './config.js'

const bot = new Bot(config.botToken)

const commands = [
  { command: 'start', description: 'Åbn Zeynos og se velkomst' },
  { command: 'menu', description: 'Se menukortet' },
  { command: 'order', description: 'Bestil i appen' },
  { command: 'hours', description: 'Åbningstider' },
  { command: 'help', description: 'Hjælp og kommandoer' },
]

async function main() {
  const me = await bot.api.getMe()
  console.log(`[setup] configuring @${me.username} (${me.id})`)

  await bot.api.setMyCommands(commands)
  console.log(`[setup] registered ${commands.length} commands`)

  if (hasValidWebApp()) {
    await bot.api.setChatMenuButton({
      menu_button: {
        type: 'web_app',
        text: 'Åbn Zeynos',
        web_app: { url: config.webAppUrl },
      },
    })
    console.log(`[setup] chat menu button -> Mini App at ${config.webAppUrl}`)
  } else {
    await bot.api.setChatMenuButton({ menu_button: { type: 'commands' } })
    console.log('[setup] no valid https WEBAPP_URL — menu button left as command list.')
    console.log('        Set WEBAPP_URL to your deployed HTTPS URL and re-run to enable the Mini App button.')
  }

  console.log('[setup] done ✅')
}

main().catch((err) => {
  console.error('[setup] failed', err)
  process.exit(1)
})
