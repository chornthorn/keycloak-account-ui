import type { User, Organization, Group } from '@/types';

// Current user (mock)
export const currentUser: User = {
    id: 'user-8472',
    email: 'alexandra.martinez@example.dev',
    firstName: 'Alexandra',
    lastName: 'Martinez',
    organizationId: 'org-khodecamp',
    createdAt: '2023-08-15T14:30:00Z',
    updatedAt: '2024-12-15T09:22:00Z',
    settings: {
        theme: 'dark',
        notifications: false,
    },
};

// Mock users for workspace members
export const mockUsers: User[] = [
    currentUser,
    {
        id: 'user-2',
        email: 'john.doe@example.com',
        firstName: 'John',
        lastName: 'Doe',
        organizationId: 'org-khodecamp',
        createdAt: '2024-02-01T00:00:00Z',
        updatedAt: '2024-11-01T00:00:00Z',
    },
    {
        id: 'user-3',
        email: 'sarah.smith@example.com',
        firstName: 'Sarah',
        lastName: 'Smith',
        organizationId: 'org-khodecamp',
        createdAt: '2024-03-01T00:00:00Z',
        updatedAt: '2024-10-01T00:00:00Z',
    },
    {
        id: 'user-4',
        email: 'mike.johnson@example.com',
        firstName: 'Mike',
        lastName: 'Johnson',
        organizationId: 'org-abc',
        createdAt: '2024-04-01T00:00:00Z',
        updatedAt: '2024-09-01T00:00:00Z',
    },
    {
        id: 'user-5',
        email: 'emma.wilson@example.com',
        firstName: 'Emma',
        lastName: 'Wilson',
        organizationId: 'org-abc',
        createdAt: '2024-05-01T00:00:00Z',
        updatedAt: '2024-08-01T00:00:00Z',
    },
];

// Mock organizations
export const mockOrganizations: Organization[] = [
    {
        id: 'org-khodecamp',
        name: 'khodecamp',
        domains: ['khodecamp.com'],
        description: '',
        membershipType: 'member',
        createdAt: '2023-01-15T00:00:00Z',
        updatedAt: '2024-01-15T00:00:00Z',
    },
    {
        id: 'org-abc',
        name: 'abc',
        domains: ['abc.com'],
        description: '',
        membershipType: 'member',
        createdAt: '2023-02-01T00:00:00Z',
        updatedAt: '2024-02-01T00:00:00Z',
    },
];

// Mock groups
export const mockGroups: Group[] = [
    {
        id: 'group-admins',
        name: 'Administrators',
        path: '/Administrators',
        directMembership: true,
        createdAt: '2023-01-15T00:00:00Z',
        updatedAt: '2024-01-15T00:00:00Z',
    },
    {
        id: 'group-developers',
        name: 'Developers',
        path: '/Developers',
        directMembership: true,
        createdAt: '2023-02-01T00:00:00Z',
        updatedAt: '2024-02-01T00:00:00Z',
    },
    {
        id: 'group-users',
        name: 'Users',
        path: '/Users',
        directMembership: false,
        createdAt: '2023-03-01T00:00:00Z',
        updatedAt: '2024-03-01T00:00:00Z',
    },
    {
        id: 'group-managers',
        name: 'Managers',
        path: '/Management/Managers',
        directMembership: true,
        createdAt: '2023-04-01T00:00:00Z',
        updatedAt: '2024-04-01T00:00:00Z',
    },
];

export function getUserById(id: string): User | undefined {
    return mockUsers.find(user => user.id === id);
}

export function getOrganizationById(id: string): Organization | undefined {
    return mockOrganizations.find(org => org.id === id);
}

export function getCurrentUserOrganization(): Organization | undefined {
    return getOrganizationById(currentUser.organizationId);
}