
import React from 'react';
import { Star } from 'lucide-react';

interface TestimonialCardProps {
    quote: string;
    name: string;
    role: string;
    avatar: string;
}

const Rating: React.FC<{ stars: number }> = ({ stars }) => (
    <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={`w-4 h-4 ${i < stars ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} />
        ))}
    </div>
);

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, name, role, avatar }) => {
    return (
        <div className="p-8 bg-gray-900/50 rounded-lg border border-gray-800 flex flex-col h-full">
            <Rating stars={5} />
            <p className="mt-4 text-gray-300 flex-grow">"{quote}"</p>
            <div className="mt-6 flex items-center">
                <img src={avatar} alt={name} className="w-12 h-12 rounded-full object-cover" />
                <div className="ml-4">
                    <p className="font-semibold text-white">{name}</p>
                    <p className="text-sm text-gray-400">{role}</p>
                </div>
            </div>
        </div>
    );
};


export const TestimonialsSection: React.FC = () => {
    const testimonials = [
        {
            quote: "This is a game-changer. Having Gemini and GPT-4 in one place has supercharged my workflow. I'm shipping features twice as fast.",
            name: 'Sarah L.',
            role: 'Senior Frontend Engineer',
            avatar: 'https://picsum.photos/id/1027/100/100',
        },
        {
            quote: "The context memory is insane. I can pick up complex coding conversations from days ago without missing a beat. Highly recommended.",
            name: 'Mike R.',
            role: 'Backend Developer',
            avatar: 'https://picsum.photos/id/1005/100/100',
        },
        {
            quote: "As a student, the free tier is incredibly generous. It's the best learning tool I've ever used for understanding complex algorithms.",
            name: 'Jessica P.',
            role: 'Computer Science Student',
            avatar: 'https://picsum.photos/id/1011/100/100',
        },
    ];

    return (
        <section className="py-20 sm:py-24 lg:py-32 bg-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white">Loved by Developers Worldwide</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">Don't just take our word for it. Here's what our users are saying.</p>
                </div>
                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <TestimonialCard key={index} {...testimonial} />
                    ))}
                </div>
            </div>
        </section>
    );
};
