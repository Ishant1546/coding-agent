
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionItemProps {
    question: string;
    answer: string;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-gray-800">
            <button
                className="w-full flex justify-between items-center text-left py-6"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className="text-lg font-medium text-white">{question}</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`} />
            </button>
            <div
                className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
                <div className="overflow-hidden">
                    <p className="pb-6 text-gray-300">{answer}</p>
                </div>
            </div>
        </div>
    );
};

export const FaqSection: React.FC = () => {
    const faqs = [
        {
            question: 'What AI models can I use?',
            answer: 'Our platform provides access to a wide range of models, including those from OpenRouter, Google Gemini (Flash & Pro), and OpenAI\'s ChatGPT series. Pro users have access to all available models.',
        },
        {
            question: 'Is my chat history private?',
            answer: 'Yes, your privacy is our priority. Your chat history is encrypted and stored securely. We do not use your data for training models. You have full control to delete your history at any time.',
        },
        {
            question: 'Do I need an account to start?',
            answer: 'You can try a limited version of our chat agent without an account. To save your history, access Pro models, and use the full workspace, you will need to sign up for a free or paid plan.',
        },
        {
            question: 'How is billing handled?',
            answer: 'We use Stripe for secure payment processing. You can manage your subscription, view invoices, and change your plan at any time from your account dashboard. We support all major credit cards.',
        },
    ];

    return (
        <section className="py-20 sm:py-24 lg:py-32">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white">Frequently Asked Questions</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">Have questions? We've got answers. If you can't find what you're looking for, feel free to contact us.</p>
                </div>
                <div className="mt-16 max-w-3xl mx-auto">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} {...faq} />
                    ))}
                </div>
            </div>
        </section>
    );
};
