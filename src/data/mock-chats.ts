export type Channel = 'whatsapp' | 'mail' | 'chatbot';

export interface Message {
    id: string;
    content: string;
    sender: 'user' | 'agent' | 'system';
    timestamp: string;
}

export interface Conversation {
    id: string;
    customerName: string;
    customerAvatar?: string;
    channel: Channel;
    lastMessage: string;
    timestamp: string;
    unreadCount: number;
    status: 'open' | 'closed' | 'pending';
    assignedTo?: string;
    messages: Message[];
    email?: string;
    phone?: string;
}

export const mockConversations: Conversation[] = [
    {
        id: '1',
        customerName: 'Alice Smith',
        channel: 'whatsapp',
        lastMessage: 'Hi, I need help with my order #12345',
        timestamp: '10:30 AM',
        unreadCount: 2,
        status: 'open',
        phone: '+1 234 567 8900',
        messages: [
            { id: 'm1', content: 'Hi, I need help with my order #12345', sender: 'user', timestamp: '10:30 AM' }
        ]
    },
    {
        id: '2',
        customerName: 'Bob Jones',
        channel: 'mail',
        lastMessage: 'Re: Product Inquiry - Enterprise Plan',
        timestamp: 'Yesterday',
        unreadCount: 0,
        status: 'pending',
        assignedTo: 'Sarah',
        email: 'bob.jones@example.com',
        messages: [
            { id: 'm1', content: 'Hello, I would like to know more about the Enterprise plan.', sender: 'user', timestamp: 'Yesterday 2:00 PM' },
            { id: 'm2', content: 'Hi Bob, thanks for reaching out. I can help with that.', sender: 'agent', timestamp: 'Yesterday 2:30 PM' }
        ]
    },
    {
        id: '3',
        customerName: 'Visitor #9921',
        channel: 'chatbot',
        lastMessage: 'Does this integrate with Salesforce?',
        timestamp: 'Now',
        unreadCount: 1,
        status: 'open',
        messages: [
            { id: 'm1', content: 'Does this integrate with Salesforce?', sender: 'user', timestamp: 'Now' }
        ]
    },
    {
        id: '4',
        customerName: 'Charlie Day',
        channel: 'whatsapp',
        lastMessage: 'Thanks for the quick response!',
        timestamp: 'Mon',
        unreadCount: 0,
        status: 'closed',
        phone: '+1 987 654 3210',
        messages: [
            { id: 'm1', content: 'Is my refund processed?', sender: 'user', timestamp: 'Mon 9:00 AM' },
            { id: 'm2', content: 'Yes, it has been processed.', sender: 'agent', timestamp: 'Mon 9:15 AM' },
            { id: 'm3', content: 'Thanks for the quick response!', sender: 'user', timestamp: 'Mon 9:16 AM' }
        ]
    }
];

export interface TeamMember {
    id: string;
    name: string;
    role: string;
    avatar?: string;
    status: 'online' | 'offline' | 'busy';
}

export const mockTeam: TeamMember[] = [
    { id: 't1', name: 'Sarah Connor', role: 'Support Agent', status: 'online' },
    { id: 't2', name: 'Mike Ross', role: 'Sales Rep', status: 'busy' },
    { id: 't3', name: 'Jessica Pearson', role: 'Manager', status: 'offline' },
];
