import React from 'react'
import type { Connection, Conversation } from '../types'
import FallbackScreen from './FallbackScreen'
import ChatHeader from './chat/ChatHeader'
import MessagesList from './chat/MessagesList'
import MessageInput from './chat/MessageInput'
import EmptyConversation from './chat/EmptyConversation'

interface ChatPanelProps {
  selectedConnection: Connection | null
  conversation: Conversation | null
  onSendMessage: (text: string) => void
  onDeleteMessage: (messageId: string) => void
}

const ChatPanel: React.FC<ChatPanelProps> = ({
  selectedConnection,
  conversation,
  onSendMessage,
  onDeleteMessage,
}) => {
  // No conversation selected - Fallback screen
  if (!selectedConnection) {
    return <FallbackScreen />
  }

  const hasMessages = conversation && conversation.messages.length > 0

  return (
    <div className="flex flex-col h-full">
      <ChatHeader connection={selectedConnection} />
      
      {hasMessages ? (
        <MessagesList 
          messages={conversation.messages} 
          onDeleteMessage={onDeleteMessage} 
        />
      ) : (
        <EmptyConversation connection={selectedConnection} />
      )}

      <MessageInput onSendMessage={onSendMessage} />
    </div>
  )
}

export default ChatPanel
