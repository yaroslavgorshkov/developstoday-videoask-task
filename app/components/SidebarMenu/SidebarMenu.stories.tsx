import type { Meta, StoryObj } from '@storybook/react';
import { SidebarMenu } from './SidebarMenu';

const meta: Meta<typeof SidebarMenu> = {
    title: 'Components/SidebarMenu',
    component: SidebarMenu,
    tags: ['autodocs'],
    argTypes: {
        items: {
            control: 'object',
            description: 'Array of menu items with optional children',
        },
        onClose: { action: 'closed', description: 'Callback when menu closes' },
    },
};

export default meta;
type Story = StoryObj<typeof SidebarMenu>;

export const SimpleMenu: Story = {
    args: {
        items: [
            { label: 'Home', href: '/' },
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
        ],
        onClose: () => {},
    },
};

export const NestedMenu: Story = {
    args: {
        items: [
            { label: 'Home', href: '/' },
            {
                label: 'Products',
                children: [
                    { label: 'Product A', href: '/products/a' },
                    {
                        label: 'Product B',
                        children: [
                            { label: 'Option 1', href: '/products/b/1' },
                            { label: 'Option 2', href: '/products/b/2' },
                        ],
                    },
                ],
            },
            { label: 'Contact', href: '/contact' },
        ],
        onClose: () => {},
    },
};
