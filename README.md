# WhatsApp Web Clone

A modern WhatsApp Web clone built with React, TypeScript, and Tailwind CSS. This application replicates the core messaging interface of WhatsApp Web with a clean, responsive design.

![WhatsApp Web Clone](https://img.shields.io/badge/React-18+-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3+-blue)

## Features

✨ **Core Functionality**
- Two-pane layout with conversations list and chat panel
- 5 predefined connections with profile pictures
- Real-time message sending and display
- Message deletion with hover-to-reveal delete button
- Automatic scroll to latest message
- Conversation state management

🎨 **UI/UX**
- WhatsApp Web-inspired design
- Responsive layout
- Smooth animations and transitions
- Online/offline status indicators
- Custom scrollbars
- Message timestamps
- Fallback screens for different states

📱 **States Handled**
- **No Selection**: Welcome screen (Exhibit 3a equivalent)
- **New Conversation**: Placeholder for first message (Exhibit 3b equivalent)
- **Active Conversation**: Full chat interface with messages (Exhibit 3c equivalent)

## Tech Stack

- **React 19** - UI library with hooks
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and development server

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd react-assignment
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Select a Connection**: Click on any of the 5 predefined connections in the left pane
2. **Send Messages**: Type in the message input field and press Enter or click the send button
3. **Delete Messages**: Hover over any message to reveal the delete button (red X)
4. **Switch Conversations**: Click on different connections to switch between conversations
5. **Reset**: Refresh the page to reset all conversations

## Project Structure

```
src/
├── components/
│   ├── ConversationsList.tsx  # Left pane - connections list
│   └── ChatPanel.tsx          # Right pane - messages interface
├── constants/
│   └── connections.tsx        # Predefined user connections
├── types/
│   └── index.ts              # TypeScript interfaces
├── App.tsx                   # Main application component
├── App.css                   # Application styles
└── index.css                 # Global styles and Tailwind
```

## Key Components

### ConversationsList
- Displays 5 predefined connections
- Shows profile pictures and online status
- Handles connection selection
- Search bar (UI only)

### ChatPanel
- Manages three different states (no selection, new chat, active chat)
- Message input and sending functionality
- Message display with timestamps
- Delete message functionality
- Auto-scroll to latest messages

## Features in Detail

### Message Management
- Messages are stored in component state
- Each message has unique ID, text, timestamp, and conversation ID
- Messages persist during session but reset on page refresh
- Delete functionality removes messages from the conversation

### Responsive Design
- Mobile-friendly layout
- Proper overflow handling for long message lists
- Responsive text sizing and spacing

### State Management
- React hooks (useState) for local state management
- Conversations are created dynamically when first message is sent
- Clean separation between UI state and data state

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request
