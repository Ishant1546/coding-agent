import React from 'react';
import { User, Bot, Copy, ThumbsUp, ThumbsDown } from 'lucide-react';
import type { Message } from '../../types';

// Simple simulated syntax highlighter for code blocks
const CodeBlock: React.FC<{ language: string; code: string }> = ({ language, code }) => {
    const highlight = (line: string) => {
        // This is a very basic simulation. A real implementation would use a library.
        return line
            .replace(/\b(def|return|class|import|from|if|else|for|in|while|try|except|pass)\b/g, '<span class="text-purple-400">$&</span>')
            .replace(/\b(self|True|False|None)\b/g, '<span class="text-indigo-400">$&</span>')
            .replace(/(["'])(?:(?=(\\?))\2.)*?\1/g, '<span class="text-green-400">$&</span>')
            .replace(/#.*/g, '<span class="text-gray-500">$&</span>')
            .replace(/(\w+)\(/g, '<span class="text-blue-400">$&</span>');
    };

    return (
        <div className="bg-gray-900/70 rounded-lg my-4 overflow-hidden">
            <div className="flex justify-between items-center px-4 py-2 bg-gray-800/50">
                <span className="text-xs text-gray-400 font-mono">{language}</span>
                <button 
                    onClick={() => navigator.clipboard.writeText(code)}
                    className="flex items-center text-xs text-gray-400 hover:text-white transition-colors"
                >
                    <Copy size={14} className="mr-1.5" />
                    Copy code
                </button>
            </div>
            <pre className="p-4 text-sm overflow-x-auto text-white">
                <code dangerouslySetInnerHTML={{ __html: code.split('\n').map(highlight).join('\n') }} />
            </pre>
        </div>
    );
};

// Parses message content and renders text and code blocks
const MessageContent: React.FC<{ content: string }> = ({ content }) => {
    const parts = content.split(/(```[\s\S]*?```)/g);

    return (
        <>
            {parts.map((part, index) => {
                const codeBlockMatch = part.match(/```(\w+)?\n([\s\S]*?)```/);
                if (codeBlockMatch) {
                    const language = codeBlockMatch[1] || 'plaintext';
                    const code = codeBlockMatch[2].trim();
                    return <CodeBlock key={index} language={language} code={code} />;
                }
                return <p key={index} className="whitespace-pre-wrap">{part}</p>;
            })}
        </>
    );
};


export const MessageBubble: React.FC<{ message: Message }> = ({ message }) => {
    const isUser = message.role === 'user';
    const isAssistant = message.role === 'assistant';

    const bubbleClasses = isUser
        ? 'bg-blue-600 text-white rounded-br-none'
        : 'bg-gray-800 text-gray-200 border border-gray-700 rounded-bl-none';

    return (
        <div className={`flex items-start gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
            {isAssistant && (
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-600 to-gray-400 flex-shrink-0 flex items-center justify-center">
                    <Bot size={18} className="text-white" />
                </div>
            )}

            <div className={`p-4 rounded-lg max-w-2xl ${bubbleClasses}`}>
                 <div className="prose prose-sm prose-invert max-w-none">
                    <MessageContent content={message.content} />
                </div>
                {isAssistant && (
                    <div className="mt-3 pt-2 border-t border-gray-700/50 flex items-center justify-between">
                         <div className="flex items-center">
                            <img src={message.model?.provider.logo} alt={message.model?.provider.name} className="w-4 h-4 mr-2" />
                            <span className="text-xs text-gray-400">{message.model?.name}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-500">
                             <button className="p-1 hover:text-white"><Copy size={14} /></button>
                             <button className="p-1 hover:text-white"><ThumbsUp size={14} /></button>
                             <button className="p-1 hover:text-white"><ThumbsDown size={14} /></button>
                        </div>
                    </div>
                )}
            </div>

             {isUser && (
                <div className="w-8 h-8 rounded-full bg-gray-700 flex-shrink-0 flex items-center justify-center">
                    <User size={18} className="text-white" />
                </div>
            )}
        </div>
    );
};