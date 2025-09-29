import React from 'react'
import type { Connection } from '../../types'

interface ConversationItemProps {
  connection: Connection
  isSelected: boolean
  onSelect: (connection: Connection) => void
}

const ConversationItem: React.FC<ConversationItemProps> = ({ 
  connection, 
  isSelected, 
  onSelect 
}) => {
  return (
    <div
      onClick={() => onSelect(connection)}
      className={`flex items-center p-4 cursor-pointer border-b border-gray-100 hover:bg-gray-50 transition-colors ${
        isSelected ? 'bg-gray-100' : ''
      }`}
    >
      <div className="relative">
        <img
          src={connection.profileImg}
          alt={connection.name}
          className="w-12 h-12 rounded-full object-cover"
        />
      </div>
      
      <div className="ml-3 flex-1 min-w-0">
        <div className="flex justify-between items-baseline">
          <p className="text-gray-900 font-medium truncate">
            {connection.name}
          </p>
        </div>
      </div>
      
      {isSelected && (
        <div className="w-1 h-8 bg-green-500 rounded-r-full ml-2"></div>
      )}
    </div>
  )
}

export default ConversationItem
