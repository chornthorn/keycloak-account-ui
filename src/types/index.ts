export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    avatar?: string;
    organizationId: string;
    createdAt: string;
    updatedAt: string;
    settings?: {
        theme?: 'light' | 'dark' | 'system';
        notifications?: boolean;
    };
}

export interface Organization {
    id: string;
    name: string;
    domains: string[];
    description: string;
    membershipType: 'owner' | 'admin' | 'member';
    createdAt: string;
    updatedAt: string;
}

export interface Group {
    id: string;
    name: string;
    path: string;
    directMembership: boolean;
    createdAt: string;
    updatedAt: string;
}
