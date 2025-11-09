import React from 'react';

export const HeroSection: React.FC = () => {
    return (
        <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 lg:pt-48 lg:pb-32 min-h-screen flex items-center justify-center">
            {/* Background Gradient Animation */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 right-0 w-[80rem] h-[80rem] bg-gradient-radial from-white/5 to-transparent -translate-y-1/2 translate-x-1/2 rounded-full animate-[spin_20s_linear_infinite]"></div>
                <div className="absolute bottom-0 left-0 w-[60rem] h-[60rem] bg-gradient-radial from-gray-500/10 to-transparent translate-y-1/2 -translate-x-1/2 rounded-full animate-[spin_30s_linear_infinite_reverse]"></div>
            </div>
            
            <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 tracking-tight">
                    Code Smarter, Build Faster
                    <br />
                    <span className="block">with Every Model in One Place.</span>
                </h1>
                <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-300">
                    An intelligent coding agent connecting OpenRouter, Gemini, and ChatGPT — built for developers who move fast.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a href="#" className="w-full sm:w-auto px-8 py-3 text-black bg-gradient-to-r from-white to-gray-400 rounded-md font-semibold text-lg hover:opacity-90 transition-opacity transform hover:scale-105">
                        Start Chat
                    </a>
                    <a href="#" className="w-full sm:w-auto px-8 py-3 text-white border border-gray-600 rounded-md hover:bg-gray-800 transition-colors transform hover:scale-105">
                        See Pricing
                    </a>
                </div>
            </div>
        </section>
    );
};