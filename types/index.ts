export interface Provider {
    id: string;
    name: string;
    logo: string;
}

export interface Model {
    id: string;
    name: string;
    provider: Provider;
    description: string;
}

export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: string;
    model?: Model;
    status?: 'sending' | 'complete' | 'error';
}

export interface ChatSummary {
    id: string;
    title: string;
    model: Model;
    lastMessage: string;
    timestamp: string;
}
