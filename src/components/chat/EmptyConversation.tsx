import React from 'react'
import { CheckIcon } from '../../assets/icons'
import type { Connection } from '../../types'

interface EmptyConversationProps {
  connection: Connection
}

const EmptyConversation: React.FC<EmptyConversationProps> = ({ connection }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-gray-50 p-8">
      <div className="text-center">
        <div className="w-24 h-24 mx-auto mb-6 bg-gray-200 rounded-full flex items-center justify-center">
          <CheckIcon className="w-12 h-12 text-gray-400" />
        </div>
        <h3 className="text-xl font-medium text-gray-700 mb-2">Start a conversation</h3>
        <p className="text-gray-500 mb-6">
          Send a message to {connection.name} to begin your conversation.
        </p>
      </div>
    </div>
  )
}

export default EmptyConversation
