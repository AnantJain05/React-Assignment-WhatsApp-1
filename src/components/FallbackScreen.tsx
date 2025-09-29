import React from 'react'
import { ChatIcon } from '../assets/icons'

const FallbackScreen: React.FC = () => {
  return (
    <div className="flex flex-col h-full items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="w-32 h-32 mx-auto mb-8 bg-green-100 rounded-full flex items-center justify-center">
          <ChatIcon className="w-16 h-16 text-green-600" />
        </div>
        <h3 className="text-2xl font-light text-gray-600 mb-4">WhatsApp Web</h3>
        <p className="text-gray-500 max-w-md mx-auto leading-relaxed">
          Select a conversation to get started.
        </p>
      </div>
    </div>
  )
}

export default FallbackScreen