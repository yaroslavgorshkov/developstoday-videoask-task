'use client';

import { useState } from 'react';
import { Input } from './components/Input/Input';
import { Toast } from './components/Toast/Toast';

export default function Home() {
    const [toastVisible, setToastVisible] = useState(true);

    const handleCloseToast = () => {
        setToastVisible(false);
    };

    return (
        <div className="p-4 flex flex-col gap-8">
            <Input
                clearable
                onChange={(v) => console.log(v)}
                value={`value`}
                type="number"
            />

            <Toast
                message={'Some message from Yaroslav'}
                show={toastVisible}
                onClose={handleCloseToast}
                type="info"
            />

            <button
                className="border self-start rounded-full p-4 cursor-pointer"
                onClick={() => setToastVisible(true)}
            >
                Show me Toast
            </button>
        </div>
    );
}
