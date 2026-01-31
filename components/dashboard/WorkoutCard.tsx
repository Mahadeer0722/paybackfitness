'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface WorkoutCardProps {
    title: string;
    imageSrc: string;
    reps: string;
    sets: string;
    description: string;
}

export default function WorkoutCard({ title, imageSrc, reps, sets, description }: WorkoutCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            className="bg-secondary rounded-2xl overflow-hidden border border-gray-800 shadow-lg group hover:border-primary/50 transition-colors"
        >
            <div className="relative h-48 w-full bg-gray-900">
                {/* Using Next.js Image optimization */}
                <Image
                    src={imageSrc}
                    alt={title}
                    fill
                    className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary to-transparent" />
            </div>

            <div className="p-6">
                <h3 className="text-xl font-black uppercase tracking-wider mb-2 text-primary">{title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{description}</p>

                <div className="flex justify-between items-center border-t border-gray-800 pt-4 text-xs font-bold uppercase text-white">
                    <div className="flex flex-col">
                        <span className="text-gray-500">Sets</span>
                        <span className="text-lg">{sets}</span>
                    </div>
                    <div className="flex flex-col text-right">
                        <span className="text-gray-500">Reps</span>
                        <span className="text-lg">{reps}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
