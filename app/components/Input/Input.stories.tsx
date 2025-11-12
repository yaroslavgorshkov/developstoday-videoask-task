import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
    title: 'Components/Input',
    component: Input,
    tags: ['autodocs'],
    argTypes: {
        type: {
            control: 'text',
            description: 'Type of input (text, password, number)',
        },
        placeholder: {
            control: 'text',
        },
        clearable: {
            control: 'boolean',
        },
    },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Text: Story = {
    args: {
        type: 'text',
        placeholder: 'Enter text',
        clearable: true,
    },
};

export const Password: Story = {
    args: {
        type: 'password',
        placeholder: 'Enter password',
    },
};

export const Number: Story = {
    args: {
        type: 'number',
        placeholder: 'Enter number',
    },
};
