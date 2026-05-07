export interface CustomerEvent {
    id: string;
    type: 'page_view' | 'purchase' | 'ticket' | 'chat' | 'email';
    title: string;
    description: string;
    date: string;
    icon?: string;
}

export interface Customer {
    id: string;
    name: string;
    email: string;
    phone: string;
    avatar?: string;
    status: 'active' | 'inactive' | 'lead';
    tags: string[];
    ltv: number;
    lastActive: string;
    location: string;
    joinDate: string;
    aiSummary: string;
    journey: CustomerEvent[];
}

export const mockCustomers: Customer[] = [
    {
        id: '1',
        name: 'Alice Smith',
        email: 'alice@example.com',
        phone: '+1 234 567 8900',
        status: 'active',
        tags: ['VIP', 'Early Adopter'],
        ltv: 1250.00,
        lastActive: '2 hours ago',
        location: 'New York, USA',
        joinDate: 'Oct 15, 2023',
        aiSummary: 'Alice is a high-value customer who frequently purchases premium plans. She recently reported an issue with billing but it was resolved quickly. She prefers WhatsApp for communication.',
        journey: [
            { id: 'e1', type: 'chat', title: 'Billing Inquiry', description: 'Started a WhatsApp conversation about billing', date: '2 hours ago' },
            { id: 'e2', type: 'purchase', title: 'Subscription Renewal', description: 'Renewed Annual Subscription', date: '2 days ago' },
            { id: 'e3', type: 'page_view', title: 'Pricing Page', description: 'Viewed Pricing Page', date: '3 days ago' },
            { id: 'e4', type: 'email', title: 'Newsletter Open', description: 'Opened "New Features" newsletter', date: '1 week ago' },
        ]
    },
    {
        id: '2',
        name: 'Bob Jones',
        email: 'bob.jones@example.com',
        phone: '+1 555 0199',
        status: 'lead',
        tags: ['Enterprise Interest'],
        ltv: 0,
        lastActive: '1 day ago',
        location: 'London, UK',
        joinDate: 'Nov 01, 2023',
        aiSummary: 'Bob is a potential enterprise client. He has been interacting via email and asking about bulk pricing and Salesforce integration. Needs follow-up from Sales.',
        journey: [
            { id: 'e1', type: 'email', title: 'Enterprise Inquiry', description: 'Sent inquiry about Enterprise plan', date: '1 day ago' },
            { id: 'e2', type: 'page_view', title: 'Whitepaper Download', description: 'Downloaded Whitepaper', date: '2 days ago' },
        ]
    },
    {
        id: '3',
        name: 'Charlie Day',
        email: 'charlie@example.com',
        phone: '+1 987 654 3210',
        status: 'inactive',
        tags: ['Churn Risk'],
        ltv: 45.00,
        lastActive: '1 month ago',
        location: 'Sydney, AU',
        joinDate: 'Sep 10, 2023',
        aiSummary: 'Charlie had a refund request processed last month and has not been active since. Risk of churn is high.',
        journey: [
            { id: 'e1', type: 'ticket', title: 'Refund Request', description: 'Requested refund for last order', date: '1 month ago' },
            { id: 'e2', type: 'chat', title: 'Delivery Complaint', description: 'Complained about delivery delay', date: '1 month ago' },
        ]
    }
];
