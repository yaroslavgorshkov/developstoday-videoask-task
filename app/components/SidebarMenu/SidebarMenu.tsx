import { cn } from '@/app/helpers/cn';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export type SidebarMenuItem = {
    label: string;
    href?: string;
    children?: SidebarMenuItem[];
};

type SidebarMenuProps = {
    items: SidebarMenuItem[];
    onClose: () => void;
};

export const SidebarMenu = ({ items, onClose }: SidebarMenuProps) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <>
            <motion.div
                className="fixed inset-0 bg-black/40 z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
            />

            <motion.aside
                className="fixed right-0 top-0 h-full w-64 bg-white p-4 shadow-xl z-20 overflow-auto"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 30,
                }}
            >
                <ul className="flex flex-col gap-2">
                    {items.map(({ href, label, children }, index) => {
                        const hasChildren = !!children?.length;
                        const isOpen = openIndex === index;
                        const hasHref = !!href;
                        const buttonCombinedClassName = cn(
                            'w-full',
                            'text-left',
                            'font-medium',
                            'flex',
                            'justify-between',
                            'items-center',
                            'hover:bg-gray-100',
                            'rounded-md',
                            'transition',
                            'cursor-pointer',
                            hasHref || 'p-2'
                        );
                        return (
                            <li key={index}>
                                <button
                                    onClick={() =>
                                        setOpenIndex(isOpen ? null : index)
                                    }
                                    className={buttonCombinedClassName}
                                >
                                    {hasHref ? (
                                        <a
                                            href={href}
                                            className="p-2 w-full truncate"
                                        >
                                            {label}
                                        </a>
                                    ) : (
                                        <span className="truncate">
                                            {label}
                                        </span>
                                    )}
                                    {hasChildren && (
                                        <motion.span
                                            animate={{
                                                rotate: isOpen ? 90 : 0,
                                            }}
                                            transition={{ duration: 0.2 }}
                                            className="font-bold"
                                        >
                                            {'>'}
                                        </motion.span>
                                    )}
                                </button>

                                {hasChildren && (
                                    <AnimatePresence>
                                        {isOpen && (
                                            <motion.ul
                                                initial={{
                                                    height: 0,
                                                    opacity: 0,
                                                }}
                                                animate={{
                                                    height: 'auto',
                                                    opacity: 1,
                                                }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="pl-4 pt-1 text-sm truncate flex flex-col w-full"
                                            >
                                                {children.map(
                                                    (
                                                        { label, href },
                                                        index
                                                    ) => (
                                                        <li
                                                            key={index}
                                                            className="p-1 hover:bg-gray-100 rounded-md"
                                                        >
                                                            <a
                                                                href={href}
                                                                className="truncate w-full block"
                                                            >
                                                                {label}
                                                            </a>
                                                        </li>
                                                    )
                                                )}
                                            </motion.ul>
                                        )}
                                    </AnimatePresence>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </motion.aside>
        </>
    );
};
