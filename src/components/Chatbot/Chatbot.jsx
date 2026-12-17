import { useEffect, useRef, useState } from 'react'
import { Maximize2, MessageCircle, Minus, Sparkles, X } from 'lucide-react'
import ChatInput from './ChatInput.jsx'
import ChatMessage, { TypingIndicator } from './ChatMessage.jsx'
import { getAssistantResponse, getAssistantStatus } from './aiService.js'
import './Chatbot.css'

const welcomeMessage =
  "Hi! I'm Shweetha's AI assistant. 👋\nYou can ask me anything about Shweetha's experience, technical skills, projects and professional background."

const suggestedQuestions = [
  'Tell me about Shweetha.',
  'What are her technical skills?',
  'Tell me about her work experience.',
  'What projects has she developed?',
  'How can I contact her?',
]

function Chatbot() {
  const [messages, setMessages] = useState([
    { id: 'welcome', role: 'assistant', content: welcomeMessage },
  ])
  const [panelVisible, setPanelVisible] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [endpointConfigured, setEndpointConfigured] = useState(false)
  const launcherRef = useRef(null)
  const inputRef = useRef(null)
  const messagesEndRef = useRef(null)
  const closeTimerRef = useRef(null)
  const openPanel = () => {
    window.clearTimeout(closeTimerRef.current)
    setPanelVisible(true)
    setIsClosing(false)
    setIsMinimized(false)
    getAssistantStatus()
      .then(setEndpointConfigured)
      .catch(() => setEndpointConfigured(false))
  }

  const closePanel = () => {
    setIsClosing(true)
    window.clearTimeout(closeTimerRef.current)
    closeTimerRef.current = window.setTimeout(() => {
      setPanelVisible(false)
      setIsClosing(false)
      setIsMinimized(false)
      launcherRef.current?.focus()
    }, 220)
  }

  useEffect(() => {
    if (panelVisible && !isMinimized) inputRef.current?.focus()
  }, [panelVisible, isMinimized])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isLoading])

  useEffect(() => () => window.clearTimeout(closeTimerRef.current), [])

  useEffect(() => {
    if (!panelVisible || isClosing) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') closePanel()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [panelVisible, isClosing])

  const sendMessage = async (content) => {
    const message = content.trim()
    if (!message || isLoading) return

    const userMessage = { id: `${Date.now()}-user`, role: 'user', content: message }
    const history = messages
      .filter((item) => item.id !== 'welcome' && !item.isError)
      .slice(-10)
      .map(({ role, content: text }) => ({ role, content: text }))
    setMessages((current) => [...current, userMessage])
    setIsLoading(true)

    try {
      const answer = await getAssistantResponse(message, history, endpointConfigured)
      setMessages((current) => [
        ...current,
        { id: `${Date.now()}-assistant`, role: 'assistant', content: answer },
      ])
    } catch (error) {
      console.error('Ask Shweetha AI could not get a response:', error)
      setMessages((current) => [
        ...current,
        {
          id: `${Date.now()}-error`,
          role: 'assistant',
          content: error.message || 'The assistant could not respond. Please try again later.',
          isError: true,
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const hasAssistantResponse = messages.some(
    (message) => message.role === 'assistant' && message.id !== 'welcome' && !message.isError,
  )

  return (
    <div className="ask-shweetha-root">
      {panelVisible && (
        <section
          className={`ask-shweetha-window${isClosing ? ' is-closing' : ' is-open'}${isMinimized ? ' is-minimized' : ''}`}
          role="dialog"
          aria-label="Ask Shweetha AI chat"
          aria-modal="false"
          aria-hidden={isClosing}
          data-endpoint-configured={endpointConfigured}
        >
          <header className="ask-shweetha-header">
            <span className="ask-shweetha-header-icon" aria-hidden="true"><Sparkles size={17} /></span>
            <div className="ask-shweetha-header-copy">
              <h2>Ask Shweetha AI</h2>
              <span className="ask-shweetha-mode">
                <i />
                {endpointConfigured ? 'Live AI' : 'Preview mode · sample replies'}
              </span>
            </div>
            <div className="ask-shweetha-window-actions">
              <button
                type="button"
                aria-label={isMinimized ? 'Expand chat' : 'Minimize chat'}
                title={isMinimized ? 'Expand chat' : 'Minimize chat'}
                onClick={() => setIsMinimized((minimized) => !minimized)}
              >
                {isMinimized ? <Maximize2 size={16} /> : <Minus size={17} />}
              </button>
              <button type="button" aria-label="Close chat" title="Close chat" onClick={closePanel}>
                <X size={18} />
              </button>
            </div>
          </header>

          {!isMinimized && (
            <div className="ask-shweetha-content">
              <div className="ask-shweetha-mode-note" role="status">
                {endpointConfigured
                  ? 'Ask about Shweetha and get AI-generated answers.'
                  : 'Try sample answers now. Add a server-side OpenAI API key for live AI responses.'}
              </div>
              <div className="ask-shweetha-messages" role="log" aria-live="polite" aria-relevant="additions text">
                {messages.map((message) => <ChatMessage key={message.id} message={message} />)}
                {isLoading && <TypingIndicator />}
                <div ref={messagesEndRef} />
              </div>
              {!hasAssistantResponse && (
                <div className="ask-shweetha-suggestions">
                  <span>Suggested questions</span>
                  {suggestedQuestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      disabled={isLoading}
                      onClick={() => sendMessage(question)}
                    >
                      {question}
                    </button>
                  ))}
                </div>
              )}
              <ChatInput disabled={isLoading} inputRef={inputRef} onSend={sendMessage} />
              <p className="ask-shweetha-disclaimer">
                {endpointConfigured
                  ? 'Messages are sent to OpenAI to generate answers from Shweetha’s portfolio.'
                  : 'Preview replies are sample answers. Configure OpenAI for live responses.'}
              </p>
            </div>
          )}
        </section>
      )}
      <button
        ref={launcherRef}
        className={`ask-shweetha-launcher${panelVisible ? ' is-hidden' : ''}`}
        type="button"
        aria-label="Open Ask Shweetha AI chat"
        tabIndex={panelVisible ? -1 : 0}
        onClick={openPanel}
      >
        <MessageCircle size={23} aria-hidden="true" />
        <span className="ask-shweetha-launcher-sparkle" aria-hidden="true"><Sparkles size={12} /></span>
      </button>
    </div>
  )
}

export default Chatbot
