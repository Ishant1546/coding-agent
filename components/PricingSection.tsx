
import React from 'react';
import { Check } from 'lucide-react';

interface PricingCardProps {
    plan: string;
    price: string;
    description: string;
    features: string[];
    isFeatured?: boolean;
}

const PricingCard: React.FC<PricingCardProps> = ({ plan, price, description, features, isFeatured = false }) => {
    return (
        <div className={`relative p-8 rounded-xl border ${isFeatured ? 'border-purple-500 bg-gray-900' : 'border-gray-800 bg-gray-900/50'} transition-transform duration-300 hover:scale-105`}>
            {isFeatured && (
                <div className="absolute top-0 right-8 -translate-y-1/2 px-3 py-1 bg-purple-500 text-white text-xs font-semibold rounded-full">
                    Most Popular
                </div>
            )}
            <h3 className="text-2xl font-bold text-white">{plan}</h3>
            <p className="mt-2 text-gray-400">{description}</p>
            <p className="mt-6">
                <span className="text-4xl font-extrabold text-white">{price}</span>
                <span className="text-gray-400"> / month</span>
            </p>
            <a href="#" className={`w-full block text-center mt-8 px-6 py-3 rounded-md font-semibold transition-colors ${isFeatured ? 'bg-purple-600 text-white hover:bg-purple-700' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                Get Started
            </a>
            <ul className="mt-8 space-y-4 text-gray-300">
                {features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                        <Check className="w-5 h-5 text-purple-400 mr-3 flex-shrink-0" />
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export const PricingSection: React.FC = () => {
    const plans = [
        {
            plan: 'Free',
            price: '$0',
            description: 'For individuals and hobbyists.',
            features: ['10,000 Tokens/month', 'Access to Gemini Flash', 'Community Support'],
        },
        {
            plan: 'Pro',
            price: '$29',
            description: 'For professionals and small teams.',
            features: ['1,000,000 Tokens/month', 'Access to all models', 'Priority Support', 'Personal Workspace'],
            isFeatured: true,
        },
        {
            plan: 'Enterprise',
            price: 'Custom',
            description: 'For large organizations.',
            features: ['Unlimited Tokens', 'Dedicated Infrastructure', '24/7 Premium Support'],
        },
    ];

    return (
        <section className="py-20 sm:py-24 lg:py-32 bg-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white">Flexible Pricing for Every Need</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">Choose the plan that's right for you and start building faster today.</p>
                </div>
                <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {plans.map((plan, index) => (
                        <PricingCard key={index} {...plan} />
                    ))}
                </div>
            </div>
        </section>
    );
};
