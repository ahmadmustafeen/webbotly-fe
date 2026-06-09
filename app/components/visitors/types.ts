export interface Chatbot {
    _id: string;
    name: string;
    personalityId?: string;
    content?: any;
    initialMessage?: string;
    theme?: {
        activeTheme?: string;
        themeColor?: string;
        avatarStyle?: string;
        bubbleStyle?: string;
        welcomeMessage?: string;
        botName?: string;
        archivedSessions?: string[];
    };
}

export interface ChatSession {
    _id: string;
    chatbotId: string;
    active: boolean;
    startedAt: string;
    createdAt: string;
    updatedAt: string;
    messageCount: number;
    dev: boolean;
}

export interface ChatMessage {
    _id: string;
    chatSessionId: string;
    role: "user" | "assistant";
    content: string;
    createdAt: string;
}
