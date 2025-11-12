import { ToastType } from '../Toast';

const toastTypeStylesMap: Record<ToastType, string> = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
};

export const getToastTypeStyles = (toastTypeStyles: ToastType) =>
    toastTypeStylesMap[toastTypeStyles];
