import React, { useState, useEffect } from 'react';
import { TopNav } from '../components/chat/TopNav';
import { LeftSidebar } from '../components/chat/LeftSidebar';
import { RightUtilityPanel } from '../components/chat/RightUtilityPanel';
import { ChatViewport } from '../components/chat/ChatViewport';
import { mockModels } from '../data/mockData';
import type { ChatSummary, Message, Model } from '../types';

export const ChatPage: React.FC = () => {
    const [chats, setChats] = useState<ChatSummary[]>([]);
    const [activeChatId, setActiveChatId] = useState<string | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [currentModel, setCurrentModel] = useState<Model>(mockModels[1]); // Default to Gemini Pro
    const [composerState, setComposerState] = useState<'idle' | 'sending' | 'streaming' | 'error'>('idle');
    
    // UI State
    const [isLeftSidebarOpen, setIsLeftSidebarOpen] = useState(true);
    const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(true);

    useEffect(() => {
        // When switching chats, clear messages. In a real app, you'd fetch them.
        if (activeChatId) {
            // For this mock setup, we assume new chats are empty
            const activeChat = chats.find(c => c.id === activeChatId);
            if (activeChat?.lastMessage === '...') { // Simple check for new chat
                 setMessages([]);
            }
        } else {
            setMessages([]);
        }
    }, [activeChatId, chats]);

    const handleNewChat = () => {
        const newChatId = `chat-${Date.now()}`;
        const newChat: ChatSummary = {
            id: newChatId,
            title: 'New Conversation',
            model: currentModel,
            lastMessage: '...',
            timestamp: new Date().toISOString(),
        };
        setChats([newChat, ...chats]);
        setActiveChatId(newChatId);
    };

    const handleSendMessage = (text: string) => {
        let currentChatId = activeChatId;

        // If there's no active chat, create one first
        if (!currentChatId) {
            const newChatId = `chat-${Date.now()}`;
            const newChat: ChatSummary = {
                id: newChatId,
                title: text.substring(0, 40) + (text.length > 40 ? '...' : ''),
                model: currentModel,
                lastMessage: text,
                timestamp: new Date().toISOString(),
            };
            setChats(prev => [newChat, ...prev]);
            setActiveChatId(newChatId);
            currentChatId = newChatId;
        }

        const userMessage: Message = {
            id: `msg-${Date.now()}`,
            role: 'user',
            content: text,
            timestamp: new Date().toISOString(),
        };

        // If starting a new chat, messages will be empty. Otherwise, add to existing.
        setMessages(activeChatId === currentChatId ? prev => [...prev, userMessage] : [userMessage]);
        setComposerState('streaming');

        // Simulate AI response
        setTimeout(() => {
            const aiResponse: Message = {
                id: `msg-${Date.now() + 1}`,
                role: 'assistant',
                content: "Sure, here is a Python function to do that:\n\n```python\nimport random\n\ndef generate_random_id(length=8):\n  \"\"\"Generates a random alphanumeric ID.\"\"\"\n  chars = 'abcdefghijklmnopqrstuvwxyz0123456789'\n  return ''.join(random.choice(chars) for _ in range(length))\n\n# Example usage\nprint(generate_random_id())\n```\n\nThis function uses the `random` module to create a secure, random identifier of a specified length. Let me know if you need any modifications!",
                model: currentModel,
                timestamp: new Date().toISOString(),
            };
            setMessages(prev => [...prev, aiResponse]);
            setComposerState('idle');

            // Update chat summary
             setChats(prevChats => prevChats.map(chat => 
                chat.id === currentChatId ? { ...chat, lastMessage: 'Sure, here is a Python function...' } : chat
            ));

        }, 1500);
    };
    
    const handleSelectChat = (id: string) => {
        // In a real app, you would fetch the messages for this chat ID.
        // For our mock data, we are clearing it to simulate switching.
        setActiveChatId(id);
        setMessages([]); // Clear messages when switching chat
    };


    return (
        <div className="h-screen w-screen flex flex-col bg-black">
            <TopNav 
                currentModel={currentModel}
                onNewChat={handleNewChat}
                onToggleLeftSidebar={() => setIsLeftSidebarOpen(!isLeftSidebarOpen)}
                onToggleRightSidebar={() => setIsRightSidebarOpen(!isRightSidebarOpen)}
            />
            <div className="flex flex-1 overflow-hidden">
                <LeftSidebar
                    isOpen={isLeftSidebarOpen}
                    chats={chats}
                    activeChatId={activeChatId}
                    onSelectChat={handleSelectChat}
                    onNewChat={handleNewChat}
                />
                <main className="flex-1 flex flex-col overflow-hidden">
                    <ChatViewport
                        messages={messages}
                        composerState={composerState}
                        onSendMessage={handleSendMessage}
                    />
                </main>
                <RightUtilityPanel 
                    isOpen={isRightSidebarOpen}
                    currentModel={currentModel}
                    onModelChange={setCurrentModel}
                />
            </div>
        </div>
    );
};