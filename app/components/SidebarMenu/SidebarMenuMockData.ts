import { SidebarMenuItem } from './SidebarMenu';

export const menuItems: SidebarMenuItem[] = [
    { label: 'Dashboard', href: '#dashboard' },
    {
        label: 'Settings',
        children: [
            { label: 'Profile', href: '#profile' },
            { label: 'Security', href: '#security' },
        ],
    },
    { label: 'About', href: '#about' },
];
