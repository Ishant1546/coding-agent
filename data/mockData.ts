import type { Provider, Model, ChatSummary, Message } from '../types';

export const mockProviders: Record<string, Provider> = {
    openai: { id: 'openai', name: 'OpenAI', logo: 'https://cdn.worldvectorlogo.com/logos/openai-2.svg' },
    gemini: { id: 'gemini', name: 'Google Gemini', logo: 'https://logowik.com/content/uploads/images/google-gemini-new-20237732.logowik.com.webp' },
    openrouter: { id: 'openrouter', name: 'OpenRouter', logo: 'https://openrouter.ai/images/logo.png' },
};

export const mockModels: Model[] = [
    {
        id: 'gpt-4o',
        name: 'GPT-4o',
        provider: mockProviders.openai,
        description: 'The latest and most advanced model from OpenAI.',
    },
    {
        id: 'gemini-pro',
        name: 'Gemini 2.5 Pro',
        provider: mockProviders.gemini,
        description: 'Google\'s powerful and versatile flagship model.',
    },
    {
        id: 'gemini-flash',
        name: 'Gemini Flash',
        provider: mockProviders.gemini,
        description: 'A lighter, faster model for quick tasks.',
    },
];

export const mockChats: ChatSummary[] = [];

export const mockMessages: Record<string, Message[]> = {};
