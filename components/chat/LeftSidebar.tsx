import React from 'react';
import { Plus, Search, MessageSquare } from 'lucide-react';
import type { ChatSummary } from '../../types';

interface LeftSidebarProps {
    isOpen: boolean;
    chats: ChatSummary[];
    activeChatId: string;
    onSelectChat: (id: string) => void;
    onNewChat: () => void;
}

const ChatListItem: React.FC<{ chat: ChatSummary; isActive: boolean; onClick: () => void; }> = ({ chat, isActive, onClick }) => {
    return (
        <button 
            onClick={onClick}
            className={`w-full text-left p-3 rounded-lg transition-colors ${isActive ? 'bg-gray-800' : 'hover:bg-gray-800/50'}`}
        >
            <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-white truncate flex-1">{chat.title}</p>
                 <img src={chat.model.provider.logo} alt={chat.model.provider.name} className="w-4 h-4 ml-2 flex-shrink-0" />
            </div>
            <p className="text-xs text-gray-400 mt-1 truncate">{chat.lastMessage}</p>
        </button>
    );
};


export const LeftSidebar: React.FC<LeftSidebarProps> = ({ isOpen, chats, activeChatId, onSelectChat, onNewChat }) => {
    if (!isOpen) return null;

    return (
        <aside className="w-80 bg-gray-900/50 border-r border-gray-800 flex flex-col p-4 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">Chats</h2>
                <button 
                    onClick={onNewChat}
                    className="p-2 text-gray-300 hover:text-white hover:bg-gray-700 rounded-md"
                    aria-label="New Chat"
                >
                    <Plus size={20} />
                </button>
            </div>
            <div className="relative mb-4">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                    type="text"
                    placeholder="Search chats..."
                    className="w-full bg-gray-800 border border-gray-700 rounded-md pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
                />
            </div>
            <div className="flex-1 overflow-y-auto -mr-2 pr-2 space-y-2">
                {chats.length > 0 ? (
                    chats.map(chat => (
                        <ChatListItem
                            key={chat.id}
                            chat={chat}
                            isActive={chat.id === activeChatId}
                            onClick={() => onSelectChat(chat.id)}
                        />
                    ))
                ) : (
                    <div className="text-center py-10">
                        <MessageSquare className="mx-auto text-gray-600" size={40} />
                        <p className="mt-2 text-sm text-gray-500">No chats yet.</p>
                        <button onClick={onNewChat} className="mt-4 text-sm text-purple-400 hover:underline">
                            Start a new conversation
                        </button>
                    </div>
                )}
            </div>
        </aside>
    );
};
