import { useState } from 'react'
import './App.css'
import { CONNECTIONS } from './constants/connections'
import type { Connection, Message, Conversation } from './types'
import ConversationsList from './components/ConversationsList'
import ChatPanel from './components/ChatPanel'

function App() {
  const [selectedConnection, setSelectedConnection] = useState<Connection | null>(null)
  const [conversations, setConversations] = useState<Conversation[]>([])

  const getCurrentConversation = (): Conversation | null => {
    if (!selectedConnection) return null
    return conversations.find(c => c.connectionId === selectedConnection.id) || null
  }

  const addMessage = (text: string) => {
    if (!selectedConnection) return

    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      timestamp: new Date(),
      conversationId: selectedConnection.id,
    }

    setConversations(prev => {
      const existingConversation = prev.find(c => c.connectionId === selectedConnection.id)
      
      if (existingConversation) {
        return prev.map(c => 
          c.connectionId === selectedConnection.id 
            ? { ...c, messages: [...c.messages, newMessage] }
            : c
        )
      } else {
        const newConversation: Conversation = {
          id: selectedConnection.id,
          connectionId: selectedConnection.id,
          messages: [newMessage],
        }
        return [...prev, newConversation]
      }
    })
  }

  const deleteMessage = (messageId: string) => {
    setConversations(prev => 
      prev.map(conversation => ({
        ...conversation,
        messages: conversation.messages.filter(msg => msg.id !== messageId) 
      }))
    )
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-1/3 bg-white border-r border-gray-300">
        <ConversationsList
          connections={CONNECTIONS}
          selectedConnection={selectedConnection}
          onSelectConnection={setSelectedConnection}
        />
      </div>
      <div className="flex-1">
        <ChatPanel
          selectedConnection={selectedConnection}
          conversation={getCurrentConversation()}
          onSendMessage={addMessage}
          onDeleteMessage={deleteMessage}
        />
      </div>
    </div>
  )
}

export default App
