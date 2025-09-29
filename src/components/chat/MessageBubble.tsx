import React from 'react'
import { DeleteIcon } from '../../assets/icons'
import { formatTime } from '../../utils'
import type { Message } from '../../types'

interface MessageBubbleProps {
  message: Message
  onDelete: (messageId: string) => void
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, onDelete }) => {
  return (
    <div className="flex justify-end mb-4 group">
      <div className="relative max-w-xs lg:max-w-md bg-green-500 text-white rounded-lg px-4 py-2 shadow">
        <button
          onClick={() => onDelete(message.id)}
          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center hover:bg-red-600"
        >
          <DeleteIcon className="w-4 h-4" />
        </button>
        <p className="text-sm">{message.text}</p>
        <p className="text-xs text-green-100 mt-1 text-right">
          {formatTime(message.timestamp)}
        </p>
      </div>
    </div>
  )
}

export default MessageBubble
