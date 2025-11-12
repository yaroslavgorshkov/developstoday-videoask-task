import { useState } from 'react';
import { X, Eye, EyeOff } from 'lucide-react';
import { cn } from '@/app/helpers/cn';

type InputType = 'text' | 'password' | 'number';

type InputProps = {
    type?: InputType;
    placeholder?: string;
    clearable?: boolean;
    value?: string;
    onChange?: (v: string) => void;
    className?: string;
};

export const Input = ({
    clearable,
    onChange,
    placeholder,
    type = 'text',
    value: initialValue,
    className = '',
}: InputProps) => {
    const [value, setValue] = useState(initialValue || '');
    const [isPasswordShown, setIsPasswordShown] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const targetValue = e.target.value;
        setValue(targetValue);
        onChange?.(targetValue);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (type === 'number') {
            const allowedKeys = [
                'Backspace',
                'Delete',
                'ArrowLeft',
                'ArrowRight',
                'Tab',
                'Enter',
            ];
            if (!/[0-9]/.test(e.key) && !allowedKeys.includes(e.key)) {
                e.preventDefault();
            }
        }
    };

    const handlePasswordButtonClick = () => {
        setIsPasswordShown((prev) => !prev);
    };

    const handleClear = () => {
        setValue('');
        onChange?.('');
    };

    const combinedClassName = cn(
        'text-md',
        'border-0',
        'outline-0',
        'p-4',
        'flex-1',
        'text-black',
        className
    );

    const inputType = type === 'password' && isPasswordShown ? 'text' : type;

    return (
        <div className="flex gap-2 bg-white border rounded-full max-w-[500px] w-full items-center pr-4">
            <input
                type={inputType}
                placeholder={placeholder}
                value={value}
                onChange={handleChange}
                className={combinedClassName}
                onKeyDown={handleKeyDown}
            />
            {type === 'password' && (
                <button
                    className="w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer hover:bg-gray-400 transition"
                    onClick={handlePasswordButtonClick}
                >
                    {isPasswordShown ? <Eye size={16} /> : <EyeOff size={16} />}
                </button>
            )}
            {value && clearable && (
                <button
                    className="w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer hover:bg-gray-400 transition"
                    onClick={handleClear}
                >
                    <X />
                </button>
            )}
        </div>
    );
};
