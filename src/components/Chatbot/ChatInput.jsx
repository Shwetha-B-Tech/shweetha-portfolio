import { useState } from 'react'
import { Send } from 'lucide-react'

function ChatInput({ disabled, inputRef, onSend }) {
  const [value, setValue] = useState('')

  const submit = (event) => {
    event.preventDefault()
    const message = value.trim()
    if (!message || disabled) return
    onSend(message)
    setValue('')
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault()
      event.currentTarget.form?.requestSubmit()
    }
  }

  return (
    <form className="ask-shweetha-input-form" onSubmit={submit}>
      <label className="ask-shweetha-sr-only" htmlFor="ask-shweetha-message-input">Ask Shweetha a question</label>
      <textarea
        id="ask-shweetha-message-input"
        ref={inputRef}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask about Shweetha..."
        maxLength={1000}
        rows={1}
        disabled={disabled}
      />
      <button
        className="ask-shweetha-send"
        type="submit"
        disabled={disabled || !value.trim()}
        aria-label="Send message"
      >
        <Send size={17} aria-hidden="true" />
      </button>
    </form>
  )
}

export default ChatInput
