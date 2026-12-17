import { Sparkles } from 'lucide-react'

function ChatMessage({ message }) {
  const isUser = message.role === 'user'

  return (
    <div className={`ask-shweetha-message ${isUser ? 'is-user' : 'is-assistant'}${message.isError ? ' has-error' : ''}`}>
      {!isUser && (
        <span className="ask-shweetha-avatar" aria-hidden="true">
          <Sparkles size={14} />
        </span>
      )}
      <div className="ask-shweetha-message-content">
        {!isUser && <span className="ask-shweetha-sender">Ask Shweetha AI</span>}
        <p>{message.content}</p>
      </div>
    </div>
  )
}

export function TypingIndicator() {
  return (
    <div className="ask-shweetha-message is-assistant" role="status" aria-label="Shweetha's assistant is typing">
      <span className="ask-shweetha-avatar" aria-hidden="true"><Sparkles size={14} /></span>
      <div className="ask-shweetha-message-content">
        <span className="ask-shweetha-sender">Ask Shweetha AI</span>
        <span className="ask-shweetha-typing" aria-hidden="true"><i /><i /><i /></span>
        <span className="ask-shweetha-sr-only">Preparing a reply</span>
      </div>
    </div>
  )
}

export default ChatMessage
