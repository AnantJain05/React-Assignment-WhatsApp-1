import React from 'react'

const ConversationsHeader: React.FC = () => {
  return (
    <div className="bg-gray-50 p-4 border-b border-gray-200">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-800">Chats</h1>
      </div>
    </div>
  )
}

export default ConversationsHeader
