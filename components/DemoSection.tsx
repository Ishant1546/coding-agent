
import React, { useState, useEffect } from 'react';

const TypingIndicator: React.FC = () => (
    <div className="flex items-center space-x-1">
        <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></div>
        <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse [animation-delay:0.2s]"></div>
        <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse [animation-delay:0.4s]"></div>
    </div>
);

const codeResponse = `
def reverse_string(s):
  """Reverses a given string."""
  return s[::-1]

# Example usage:
print(reverse_string("hello"))
# Output: "olleh"
`.trim();

export const DemoSection: React.FC = () => {
    const [messages, setMessages] = useState<React.ReactNode[]>([]);
    const [isTyping, setIsTyping] = useState(false);

    useEffect(() => {
        const sequence = [
            { type: 'user', content: 'Write a Python function to reverse a string.' },
            { type: 'ai', content: codeResponse, isCode: true },
        ];
        
        let i = 0;
        const addMessage = () => {
            if (i >= sequence.length) return;
            const item = sequence[i];

            if (item.type === 'user') {
                setMessages(prev => [...prev, 
                    <div key={i} className="flex justify-end">
                        <div className="bg-gray-700 text-white p-3 rounded-lg max-w-lg">
                            {item.content}
                        </div>
                    </div>
                ]);
                setTimeout(() => { i++; addMessage(); }, 1000);
            } else {
                setIsTyping(true);
                setTimeout(() => {
                    setIsTyping(false);
                    setMessages(prev => [...prev,
                        <div key={i} className="flex">
                            <div className="bg-gray-900 border border-gray-700 p-3 rounded-lg w-full">
                                <pre className="text-sm overflow-x-auto">
                                  <code className="language-python text-gray-300">
                                    <span className="text-purple-400">def</span> <span className="text-blue-400">reverse_string</span>(s):
                                    <br />
                                    {'  '}<span className="text-green-400">"""Reverses a given string."""</span>
                                    <br />
                                    {'  '}<span className="text-purple-400">return</span> s[::-1]
                                    <br />
                                    <br />
                                    {'  '}<span className="text-gray-500"># Example usage:</span>
                                    <br />
                                    {'  '}<span className="text-blue-400">print</span>(reverse_string(<span className="text-yellow-400">"hello"</span>))
                                    <br />
                                    {'  '}<span className="text-gray-500"># Output: "olleh"</span>
                                  </code>
                                </pre>
                            </div>
                        </div>
                    ]);
                    i++;
                }, 2000);
            }
        };

        const timer = setTimeout(addMessage, 1000);
        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <section className="py-20 sm:py-24 lg:py-32">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white">See It in Action</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">Experience the power and simplicity of our AI agent firsthand.</p>
                </div>
                <div className="mt-16 max-w-3xl mx-auto">
                    <div className="bg-black border border-gray-800 rounded-xl shadow-2xl shadow-purple-500/10 p-4 sm:p-6 space-y-4 h-96 overflow-y-auto">
                        {messages}
                        {isTyping && (
                            <div className="flex">
                                <div className="bg-gray-900 border border-gray-700 p-3 rounded-lg">
                                    <TypingIndicator />
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="text-center mt-8">
                        <button className="px-8 py-3 text-black bg-gradient-to-r from-white to-gray-400 rounded-md font-semibold text-lg hover:opacity-90 transition-opacity">
                            Try It Now
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};
