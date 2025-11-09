import React, { useRef, useEffect } from 'react';
import { MessageBubble } from './MessageBubble';
import { Composer } from './Composer';
import type { Message } from '../../types';

interface ChatViewportProps {
    messages: Message[];
    composerState: 'idle' | 'sending' | 'streaming' | 'error';
    onSendMessage: (text: string) => void;
}

const WelcomeScreen: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center">
        <div className="w-16 h-16 bg-gradient-to-tr from-gray-400 to-white rounded-2xl mb-6"></div>
        <h1 className="text-2xl font-bold text-white">AI Coding Agent</h1>
        <p className="text-gray-400 mt-2">How can I help you today?</p>
    </div>
);


const TypingIndicator: React.FC = () => (
    <div className="flex justify-start">
        <div className="bg-gray-900 border border-gray-700 p-4 rounded-lg rounded-bl-none max-w-2xl">
            <div className="flex items-center space-x-1.5">
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse [animation-delay:0.2s]"></div>
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse [animation-delay:0.4s]"></div>
            </div>
        </div>
    </div>
);

export const ChatViewport: React.FC<ChatViewportProps> = ({ messages, composerState, onSendMessage }) => {
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);


    return (
        <div className="flex-1 flex flex-col bg-black overflow-hidden">
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                {messages.length === 0 && composerState !== 'streaming' ? (
                    <WelcomeScreen />
                ) : (
                    <div className="max-w-4xl mx-auto space-y-6">
                        {messages.map((msg) => (
                            <MessageBubble key={msg.id} message={msg} />
                        ))}
                        {composerState === 'streaming' && <TypingIndicator />}
                    </div>
                )}
            </div>
            <div className="bg-black border-t border-gray-800 p-4 sm:p-6">
                <div className="max-w-4xl mx-auto">
                    <Composer onSend={onSendMessage} disabled={composerState !== 'idle'} />
                </div>
            </div>
        </div>
    );
};