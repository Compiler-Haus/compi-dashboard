export interface GreeterSettings {
    enabled: boolean;
    channel: string;
    message: string;
    dmEnabled: boolean;
    dmMessage: string;
    embedEnabled: boolean;
    embedColor: string;
    embedTitle: string;
    roleToAssign: string;
}

// Mock API functions for demo purposes
// In a real application, these would make actual HTTP requests

export const api = {
    // Server management
    async getServers() {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        return [
            {
                id: '1',
                name: 'Gaming Paradise',
                icon: '🎮',
                memberCount: 1250,
                isOwner: true,
                hasBot: true,
            },
            {
                id: '2',
                name: 'Study Group',
                icon: '📚',
                memberCount: 45,
                isOwner: false,
                hasBot: false,
            },
            {
                id: '3',
                name: 'Art Community',
                icon: '🎨',
                memberCount: 890,
                isOwner: true,
                hasBot: true,
            },
            {
                id: '4',
                name: 'Tech Talk',
                icon: '💻',
                memberCount: 567,
                isOwner: false,
                hasBot: false,
            },
            {
                id: '5',
                name: 'Music Lovers',
                icon: '🎵',
                memberCount: 2340,
                isOwner: false,
                hasBot: true,
            },
        ];
    },

    async addBotToServer(_serverId: string) {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        return { success: true, message: 'Bot added successfully!' };
    },

    // Analytics
    async getAnalytics(_serverId: string) {
        await new Promise((resolve) => setTimeout(resolve, 800));

        return {
            memberGrowth: [
                { name: 'Jan', members: 850 },
                { name: 'Feb', members: 920 },
                { name: 'Mar', members: 1050 },
                { name: 'Apr', members: 1180 },
                { name: 'May', members: 1250 },
            ],
            messageActivity: [
                { name: 'Mon', messages: 1200 },
                { name: 'Tue', messages: 1800 },
                { name: 'Wed', messages: 2100 },
                { name: 'Thu', messages: 1900 },
                { name: 'Fri', messages: 2400 },
                { name: 'Sat', messages: 2800 },
                { name: 'Sun', messages: 2200 },
            ],
            channelActivity: [
                { name: 'general', value: 35, color: 'hsl(235, 75%, 64%)' },
                { name: 'gaming', value: 25, color: 'hsl(270, 75%, 70%)' },
                { name: 'off-topic', value: 20, color: 'hsl(300, 75%, 65%)' },
                { name: 'announcements', value: 10, color: 'hsl(139, 47%, 56%)' },
                { name: 'other', value: 10, color: 'hsl(220, 9%, 65%)' },
            ],
        };
    },

    // Greeter settings
    async getGreeterSettings(_serverId: string): Promise<GreeterSettings> {
        await new Promise((resolve) => setTimeout(resolve, 500));

        return {
            enabled: true,
            channel: 'general',
            message:
                "Welcome to **{server}**, {user}! 🎉\n\nWe're glad to have you here. Please read our rules in #rules and don't hesitate to introduce yourself!",
            dmEnabled: false,
            dmMessage: 'Welcome to {server}! Thanks for joining our community.',
            embedEnabled: true,
            embedColor: '#5865F2',
            embedTitle: 'Welcome!',
            roleToAssign: 'member',
        };
    },

    async updateGreeterSettings(_serverId: string, _settings: GreeterSettings) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        return { success: true, message: 'Greeter settings updated!' };
    },

    // Contact form
    async sendContactMessage(_data: { name: string; email: string; message: string }) {
        await new Promise((resolve) => setTimeout(resolve, 1200));
        return { success: true, message: 'Message sent successfully!' };
    },
};
