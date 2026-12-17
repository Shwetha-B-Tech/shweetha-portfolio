import 'dotenv/config'
import express from 'express'
import { rateLimit } from 'express-rate-limit'
import OpenAI from 'openai'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { portfolioKnowledge } from '../src/components/Chatbot/portfolioKnowledge.js'

const app = express()
const port = Number(process.env.PORT) || 3001
const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const distPath = resolve(projectRoot, 'dist')
const allowedOrigins = new Set(
  (process.env.ALLOWED_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
)
const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY, maxRetries: 0, timeout: 25000 })
  : null

app.disable('x-powered-by')
app.set('trust proxy', Number(process.env.TRUST_PROXY) || false)
app.use(express.json({ limit: '64kb' }))
app.use('/api', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
}))

function requireAllowedOrigin(request, response, next) {
  const origin = request.get('origin')

  if (!origin || !allowedOrigins.has(origin)) {
    response.status(403).json({ error: 'Request origin is not allowed.' })
    return
  }

  next()
}

function requireOpenAIClient(response) {
  if (client) return true

  response.status(503).json({
    error: 'The AI service is not configured. Add OPENAI_API_KEY to the server environment.',
  })
  return false
}

function getKnowledgeInstructions() {
  return [
    portfolioKnowledge.responseInstructions,
    'You are Shweetha’s portfolio assistant. Keep answers concise, professional, and grounded only in the portfolio facts below.',
    `Portfolio facts: ${JSON.stringify(portfolioKnowledge)}`,
  ].join('\n\n')
}

app.get('/api/status', (_request, response) => {
  response.json({ configured: Boolean(client) })
})

app.post('/api/chat', requireAllowedOrigin, async (request, response) => {
  if (!requireOpenAIClient(response)) return

  const { message, history } = request.body ?? {}
  if (typeof message !== 'string' || !message.trim() || message.length > 1000) {
    response.status(400).json({ error: 'Message must contain between 1 and 1000 characters.' })
    return
  }

  const conversation = Array.isArray(history)
    ? history
      .filter((item) => (
        item
        && (item.role === 'user' || item.role === 'assistant')
        && typeof item.content === 'string'
        && item.content.trim()
        && item.content.length <= 1000
      ))
      .slice(-10)
      .map(({ role, content }) => ({ role, content: content.trim() }))
    : []

  try {
    const result = await client.responses.create({
      model: process.env.OPENAI_CHAT_MODEL || 'gpt-4.1-mini',
      instructions: getKnowledgeInstructions(),
      input: [...conversation, { role: 'user', content: message.trim() }],
      max_output_tokens: 400,
    })

    if (!result.output_text?.trim()) {
      response.status(502).json({ error: 'The AI service returned an empty answer.' })
      return
    }

    response.json({ answer: result.output_text.trim() })
  } catch (error) {
    console.error('AI chat request failed:', error.status || error.name)
    response.status(502).json({ error: 'The AI assistant could not respond. Please try again later.' })
  }
})

app.use('/api', (_request, response) => {
  response.status(404).json({ error: 'API route not found.' })
})

app.use(express.static(distPath))
app.use((request, response, next) => {
  if (request.method !== 'GET') {
    next()
    return
  }

  response.sendFile(resolve(distPath, 'index.html'), (error) => {
    if (error) next(error)
  })
})

app.use((error, _request, response, _next) => {
  console.error('Unhandled server error:', error.message)
  response.status(500).json({ error: 'An unexpected server error occurred.' })
})

app.listen(port, '0.0.0.0', () => {
  console.log(`Portfolio server listening on port ${port}`)
})
