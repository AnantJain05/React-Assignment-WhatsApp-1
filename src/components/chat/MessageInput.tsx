import React, { useState } from 'react'
import { SendIcon } from '../../assets/icons'
import { isValidMessage, sanitizeMessageText } from '../../utils'

interface MessageInputProps {
  onSendMessage: (text: string) => void
  disabled?: boolean
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, disabled = false }) => {
  const [messageText, setMessageText] = useState('')

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    const sanitizedText = sanitizeMessageText(messageText)
    
    if (isValidMessage(sanitizedText) && !disabled) {
      onSendMessage(sanitizedText)
      setMessageText('')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage(e)
    }
  }

  return (
    <div className="bg-gray-50 p-4 border-t border-gray-200">
      <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
        <div className="flex-1 bg-white rounded-full border border-gray-200 px-4 py-2">
          <input
            type="text"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message"
            className="w-full outline-none text-gray-700"
            disabled={disabled}
            maxLength={1000}
          />
        </div>
        <button
          type="submit"
          disabled={!isValidMessage(messageText) || disabled}
          className="p-2 bg-green-500 text-white rounded-full hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          <SendIcon className="w-6 h-6" />
        </button>
      </form>
    </div>
  )
}

export default MessageInput
