
import React from 'react';
import { Github, Twitter, MessageSquare } from 'lucide-react';

const Logo: React.FC = () => (
    <a href="#" className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-gradient-to-tr from-gray-400 to-white rounded-md"></div>
        <span className="text-xl font-bold text-white">Coding Agent</span>
    </a>
);

export const Footer: React.FC = () => {
    return (
        <>
            <footer className="relative bg-gray-900/50 border-t border-gray-800 pt-16 pb-8">
                 <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="space-y-4">
                            <Logo />
                            <p className="text-gray-400 max-w-xs">A workspace for intelligent coding, designed for speed and collaboration.</p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:col-span-2">
                            <div>
                                <h4 className="font-semibold text-white">Product</h4>
                                <ul className="mt-4 space-y-2">
                                    <li><a href="#" className="text-gray-400 hover:text-white">Chat</a></li>
                                    <li><a href="#" className="text-gray-400 hover:text-white">Pricing</a></li>
                                    <li><a href="#" className="text-gray-400 hover:text-white">Features</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-semibold text-white">Company</h4>
                                <ul className="mt-4 space-y-2">
                                    <li><a href="#" className="text-gray-400 hover:text-white">About Us</a></li>
                                    <li><a href="#" className="text-gray-400 hover:text-white">Careers</a></li>
                                    <li><a href="#" className="text-gray-400 hover:text-white">Contact</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-semibold text-white">Legal</h4>
                                <ul className="mt-4 space-y-2">
                                    <li><a href="#" className="text-gray-400 hover:text-white">Terms of Service</a></li>
                                    <li><a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center">
                        <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Coding Agent. All rights reserved.</p>
                        <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                            <a href="#" className="text-gray-400 hover:text-white"><Github size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-white"><Twitter size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-white"><MessageSquare size={20} /></a>
                        </div>
                    </div>
                </div>
            </footer>
            {/* Floating CTA */}
            <a href="#" className="fixed bottom-6 right-6 z-40 px-5 py-3 text-black bg-gradient-to-r from-white to-gray-400 rounded-full font-semibold text-base hover:opacity-90 transition-all transform hover:scale-105 shadow-lg shadow-white/20 flex items-center gap-2">
                <MessageSquare size={20} />
                Start Chat
            </a>
        </>
    );
};
