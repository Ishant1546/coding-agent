import React from 'react';
import { Plus, ChevronsLeft, ChevronsRight, User } from 'lucide-react';
import type { Model } from '../../types';

interface TopNavProps {
    currentModel: Model;
    onNewChat: () => void;
    onToggleLeftSidebar: () => void;
    onToggleRightSidebar: () => void;
}

const Logo: React.FC = () => (
    <a href="#" className="flex items-center space-x-2">
        <div className="w-7 h-7 bg-gradient-to-tr from-gray-400 to-white rounded-md"></div>
        <span className="text-lg font-bold text-white hidden sm:inline">Coding Agent</span>
    </a>
);


export const TopNav: React.FC<TopNavProps> = ({ currentModel, onNewChat, onToggleLeftSidebar, onToggleRightSidebar }) => {
    return (
        <header className="flex-shrink-0 bg-black/80 backdrop-blur-lg border-b border-gray-800 z-30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-4">
                        <button onClick={onToggleLeftSidebar} className="p-1 text-gray-400 hover:text-white lg:hidden">
                            <ChevronsRight size={20} />
                        </button>
                        <Logo />
                    </div>

                    <div className="flex items-center justify-center flex-1 px-4">
                        <div className="px-4 py-1.5 border border-gray-700 bg-gray-900 rounded-lg text-sm flex items-center">
                            <img src={currentModel.provider.logo} alt={currentModel.provider.name} className="w-4 h-4 mr-2" />
                            <span className="font-medium text-white">{currentModel.name}</span>
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button 
                            onClick={onNewChat} 
                            className="hidden sm:flex items-center space-x-2 px-3 py-1.5 bg-white/10 text-white rounded-md hover:bg-white/20 transition-colors text-sm font-medium"
                        >
                            <Plus size={16} />
                            <span>New Chat</span>
                        </button>
                        <button className="p-2 rounded-full hover:bg-gray-800">
                             <User size={20} className="text-gray-300" />
                        </button>
                        <button onClick={onToggleRightSidebar} className="p-1 text-gray-400 hover:text-white lg:hidden">
                            <ChevronsLeft size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};
