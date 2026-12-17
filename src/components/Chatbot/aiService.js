import { getMockAnswer } from './portfolioKnowledge.js'

export async function getAssistantStatus() {
  const response = await fetch('/api/status')
  if (!response.ok) {
    throw new Error(`The assistant status endpoint returned status ${response.status}.`)
  }

  const payload = await response.json()
  return Boolean(payload.configured)
}

export async function getAssistantResponse(message, history, useLiveEndpoint) {
  if (!useLiveEndpoint) {
    await new Promise((resolve) => window.setTimeout(resolve, 400))
    return getMockAnswer(message)
  }

  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), 30000)

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history }),
      signal: controller.signal,
    })

    const payload = await response.json().catch(() => ({}))
    if (!response.ok) {
      throw new Error(payload.error || `The chatbot endpoint returned status ${response.status}.`)
    }

    if (typeof payload.answer !== 'string' || !payload.answer.trim()) {
      throw new Error('The chatbot endpoint response must contain a non-empty "answer" string.')
    }

    return payload.answer.trim()
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error('The assistant took too long to respond. Please try again.')
    }

    throw error
  } finally {
    window.clearTimeout(timeoutId)
  }
}
