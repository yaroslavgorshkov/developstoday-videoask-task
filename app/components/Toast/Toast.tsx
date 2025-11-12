import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '@/app/helpers/cn';
import { getToastTypeStyles } from './helpers/getToastTypeStyles';

export type ToastType = 'success' | 'error' | 'info';

type ToastProps = {
    message: string;
    show: boolean;
    onClose: () => void;
    duration?: number;
    type?: ToastType;
    closable?: boolean;
};

export const Toast = ({
    message,
    show,
    onClose,
    duration = 3000,
    type = 'info',
    closable = true,
}: ToastProps) => {
    useEffect(() => {
        if (!show) return;
        const timer = setTimeout(onClose, duration);
        return () => clearTimeout(timer);
    }, [show, duration, onClose]);

    const toastTypeStylesClass = getToastTypeStyles(type);

    const combinedClassName = cn(
        toastTypeStylesClass,
        'fixed',
        'bottom-5',
        'right-5',
        'rounded-full',
        'px-4',
        'py-3',
        'shadow-lg',
        'flex',
        'items-center',
        'gap-3',
        'text-white'
    );

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 40 }}
                    transition={{ duration: 0.3 }}
                    className={combinedClassName}
                >
                    <span>{message}</span>
                    {closable && (
                        <button
                            onClick={onClose}
                            className="p-1 rounded-full hover:bg-white/20 transition cursor-pointer flex items-center justify-center"
                        >
                            <X size={16} />
                        </button>
                    )}
                </motion.div>
            )}
        </AnimatePresence>
    );
};
