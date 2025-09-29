import React from 'react'
import type { Connection } from '../types'
import ConversationsHeader from './conversations/ConversationsHeader'
import ConversationItem from './conversations/ConversationItem'

interface ConversationsListProps {
  connections: Connection[]
  selectedConnection: Connection | null
  onSelectConnection: (connection: Connection) => void
}

const ConversationsList: React.FC<ConversationsListProps> = ({
  connections,
  selectedConnection,
  onSelectConnection,
}) => {
  return (
    <div className="flex flex-col h-full">
      <ConversationsHeader />

      <div className="flex-1 overflow-y-auto">
        {connections.map((connection) => (
          <ConversationItem
            key={connection.id}
            connection={connection}
            isSelected={selectedConnection?.id === connection.id}
            onSelect={onSelectConnection}
          />
        ))}
      </div>
    </div>
  )
}

export default ConversationsList