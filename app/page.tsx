/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState } from 'react';
import { Input } from './components/Input/Input';
import { Toast } from './components/Toast/Toast';
import { SidebarMenu } from './components/SidebarMenu/SidebarMenu';
import { menuItems } from './components/SidebarMenu/SidebarMenuMockData';
import { AnimatePresence } from 'framer-motion';

export default function Home() {
    const [toastVisible, setToastVisible] = useState(true);
    const [menuOpen, setMenuOpen] = useState(false);

    const handleCloseToast = () => setToastVisible(false);
    const handleSidebarMenuToggleButtonClick = () =>
        setMenuOpen((prev) => !prev);
    const handleInputOnChange = () => (v: any) => console.log(v);
    const handleToastShowButtonClick = () => () => setToastVisible(true);

    return (
        <div className="p-4 flex flex-col gap-8">
            <Input
                clearable
                onChange={handleInputOnChange}
                value="value"
                type="number"
            />

            <Toast
                message="Some message from Yaroslav"
                show={toastVisible}
                onClose={handleCloseToast}
                type="info"
            />
            <button
                className="border self-start rounded-full p-4 cursor-pointer"
                onClick={handleToastShowButtonClick}
            >
                Show me Toast
            </button>

            <button
                className="border self-start rounded-full p-4 cursor-pointer"
                onClick={handleSidebarMenuToggleButtonClick}
            >
                Open Sidebar Menu
            </button>

            <AnimatePresence>
                {menuOpen && (
                    <SidebarMenu
                        items={menuItems}
                        onClose={handleSidebarMenuToggleButtonClick}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
