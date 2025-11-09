
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Logo: React.FC = () => (
    <a href="#" className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-gradient-to-tr from-gray-400 to-white rounded-md"></div>
        <span className="text-xl font-bold text-white">Coding Agent</span>
    </a>
);

export const Header: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'Chat', href: '#' },
        { name: 'Pricing', href: '#' },
        { name: 'FAQ', href: '#' },
    ];

    const navItems = (
        <>
            {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-gray-300 hover:text-white transition-colors relative group">
                    {link.name}
                    <span className="absolute bottom-[-4px] left-0 w-full h-0.5 bg-gradient-to-r from-white to-gray-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
                </a>
            ))}
        </>
    );

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-lg border-b border-gray-800' : 'bg-transparent'}`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <Logo />
                    <nav className="hidden md:flex items-center space-x-8">
                        {navItems}
                    </nav>
                    <div className="hidden md:flex items-center space-x-4">
                        <a href="#" className="px-4 py-2 text-white border border-gray-600 rounded-md hover:bg-gray-800 transition-colors">
                            Sign In
                        </a>
                        <a href="#" className="px-4 py-2 text-black bg-gradient-to-r from-white to-gray-400 rounded-md font-semibold hover:opacity-90 transition-opacity">
                            Start Chat
                        </a>
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-white">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>
            {isOpen && (
                <div className="md:hidden bg-black/90 backdrop-blur-lg">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col space-y-4">
                        {navItems}
                        <div className="flex flex-col space-y-4 pt-4 border-t border-gray-800">
                             <a href="#" className="px-4 py-2 text-white border border-gray-600 rounded-md hover:bg-gray-800 transition-colors text-center">
                                Sign In
                            </a>
                            <a href="#" className="px-4 py-2 text-black bg-gradient-to-r from-white to-gray-400 rounded-md font-semibold hover:opacity-90 transition-opacity text-center">
                                Start Chat
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};
