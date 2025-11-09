
import React from 'react';
import { Layers3, Zap, FolderGit2, ShieldCheck } from 'lucide-react';

interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
    return (
        <div className="relative p-8 bg-gray-900/50 rounded-lg overflow-hidden border border-gray-800 transition-all duration-300 hover:-translate-y-2 group">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-white/5 rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
            <div className="relative z-10">
                <div className="flex items-center justify-center w-12 h-12 bg-gray-800 rounded-lg text-white group-hover:text-purple-400 transition-colors">
                    {icon}
                </div>
                <h3 className="mt-6 text-xl font-bold text-white">{title}</h3>
                <p className="mt-2 text-gray-400">{description}</p>
            </div>
        </div>
    );
};

export const FeaturesSection: React.FC = () => {
    const features = [
        {
            icon: <Layers3 size={24} />,
            title: 'Multi-Model Power',
            description: 'Access OpenRouter, Gemini, and ChatGPT from one unified workspace for maximum flexibility.',
        },
        {
            icon: <Zap size={24} />,
            title: 'Instant Code Generation',
            description: 'Utilize smart prompts for syntax-highlighted outputs and test your code inline seamlessly.',
        },
        {
            icon: <FolderGit2 size={24} />,
            title: 'Personal Workspace',
            description: 'Save, rename, and revisit your chat sessions and coding history anytime you need.',
        },
        {
            icon: <ShieldCheck size={24} />,
            title: 'Secure & Private',
            description: 'Your conversations are end-to-end encrypted. We never use your data for training models.',
        },
    ];

    return (
        <section className="py-20 sm:py-24 lg:py-32 bg-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white">A Superior Coding Experience</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">Everything you need to accelerate your development workflow.</p>
                </div>
                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} {...feature} />
                    ))}
                </div>
            </div>
        </section>
    );
};
