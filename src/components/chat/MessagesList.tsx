import React, { useRef, useEffect } from 'react'
import { scrollToElement } from '../../utils'
import MessageBubble from './MessageBubble'
import type { Message } from '../../types'

interface MessagesListProps {
  messages: Message[]
  onDeleteMessage: (messageId: string) => void
}

const MessagesList: React.FC<MessagesListProps> = ({ messages, onDeleteMessage }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollToElement(messagesEndRef)
  }, [messages])

  return (
    <div 
      className="flex-1 overflow-y-auto p-4 bg-gray-50 bg-opacity-50"
      style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23f0f0f0" fill-opacity="0.1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
      }}
    >
      {messages.map((message) => (
        <MessageBubble 
          key={message.id} 
          message={message} 
          onDelete={onDeleteMessage} 
        />
      ))}
      <div ref={messagesEndRef} />
    </div>
  )
}

export default MessagesList
