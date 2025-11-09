import React, { useState, useRef, useEffect } from 'react';
import { SendHorizonal, CornerDownLeft } from 'lucide-react';

interface ComposerProps {
    onSend: (text: string) => void;
    disabled?: boolean;
}

export const Composer: React.FC<ComposerProps> = ({ onSend, disabled = false }) => {
    const [text, setText] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const handleSubmit = () => {
        if (text.trim() && !disabled) {
            onSend(text.trim());
            setText('');
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    };

    useEffect(() => {
        const el = textareaRef.current;
        if (el) {
            el.style.height = 'auto';
            el.style.height = `${el.scrollHeight}px`;
        }
    }, [text]);

    return (
        <div className="relative">
            <textarea
                ref={textareaRef}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything or type '/' for commands..."
                rows={1}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-4 pr-20 py-3 resize-none text-white focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
                disabled={disabled}
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center space-x-2">
                <button
                    onClick={handleSubmit}
                    disabled={disabled || !text.trim()}
                    className="p-2 bg-white text-black rounded-md hover:bg-gray-200 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors"
                    aria-label="Send message"
                >
                    <SendHorizonal size={18} />
                </button>
            </div>
        </div>
    );
};
