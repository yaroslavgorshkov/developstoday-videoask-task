/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Meta, StoryObj } from '@storybook/react';
import { Toast } from './Toast';
import { useState } from 'react';

const meta: Meta<typeof Toast> = {
    title: 'Components/Toast',
    component: Toast,
    tags: ['autodocs'],
    argTypes: {
        message: { control: 'text' },
        type: {
            control: 'select',
            options: ['success', 'error', 'info'],
        },
        duration: { control: 'number' },
        closable: { control: 'boolean' },
    },
};

export default meta;
type Story = StoryObj<typeof Toast>;

const ToastWrapper = (args: any) => {
    const [show, setShow] = useState(true);

    return (
        <>
            <button
                onClick={() => setShow(true)}
                className="mb-4 px-3 py-1 rounded bg-blue-500 text-white"
            >
                Show Toast
            </button>
            <Toast {...args} show={show} onClose={() => setShow(false)} />
        </>
    );
};

export const Success: Story = {
    render: (args) => <ToastWrapper {...args} />,
    args: {
        message: 'Operation successful!',
        type: 'success',
        duration: 3000,
        closable: true,
    },
};

export const Error: Story = {
    render: (args) => <ToastWrapper {...args} />,
    args: {
        message: 'Something went wrong.',
        type: 'error',
        duration: 4000,
        closable: true,
    },
};

export const Info: Story = {
    render: (args) => <ToastWrapper {...args} />,
    args: {
        message: 'Here is some info.',
        type: 'info',
        duration: 2000,
        closable: true,
    },
};
