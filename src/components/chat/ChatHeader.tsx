import React from 'react'
import type { Connection } from '../../types'

interface ChatHeaderProps {
  connection: Connection
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ connection }) => {
  return (
    <div className="bg-gray-50 p-4 border-b border-gray-200 flex items-center">
      <img
        src={connection.profileImg}
        alt={connection.name}
        className="w-10 h-10 rounded-full object-cover"
      />
      <div className="ml-3">
        <h2 className="text-lg font-semibold text-gray-800">{connection.name}</h2>
      </div>
    </div>
  )
}

export default ChatHeader
