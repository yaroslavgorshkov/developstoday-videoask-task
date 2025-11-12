'use client';

import { Input } from './components/Input/Input';

export default function Home() {
    const value = 100;

    return (
        <div>
            <Input
                clearable
                onChange={() => console.log(value)}
                value={`value`}
                type={'number'}
            />
        </div>
    );
}
