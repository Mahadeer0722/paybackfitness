'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import Link from 'next/link';
import { ReactNode } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends HTMLMotionProps<"button"> {
    children: ReactNode;
    href?: string;
    variant?: 'primary' | 'outline' | 'ghost';
    className?: string;
}

export default function Button({ children, href, variant = 'primary', className, ...props }: ButtonProps) {
    const baseStyles = "px-8 py-3 rounded-full font-bold text-lg uppercase tracking-wider transition-colors";
    const variants = {
        primary: "bg-primary text-primary-foreground hover:bg-opacity-90 shadow-lg shadow-red-900/40",
        outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
        ghost: "text-gray-400 hover:text-white"
    };

    const Content = (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
        </motion.button>
    );

    if (href) {
        return (
            <Link href={href} legacyBehavior>
                {Content}
            </Link>
        );
    }

    return Content;
}
