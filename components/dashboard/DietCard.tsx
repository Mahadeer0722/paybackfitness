'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Plus } from 'lucide-react';

interface DietCardProps {
    title: string;
    imageSrc: string;
    calories: string;
    protein: string;
    description: string;
    onAdd?: (calories: number) => void;
}

export default function DietCard({ title, imageSrc, calories, protein, description, onAdd }: DietCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            className="bg-secondary rounded-2xl overflow-hidden border border-gray-800 shadow-lg group hover:border-green-500/50 transition-colors relative"
        >
            <div className="relative h-48 w-full bg-gray-900">
                <Image
                    src={imageSrc}
                    alt={title}
                    fill
                    className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary to-transparent" />

                {/* Add Button */}
                {onAdd && (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onAdd(parseInt(calories));
                        }}
                        className="absolute top-4 right-4 p-2 bg-green-600 rounded-full text-white shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-green-500 transform hover:scale-110"
                        title="Add to daily tracker"
                    >
                        <Plus className="w-5 h-5" />
                    </button>
                )}
            </div>

            <div className="p-6">
                <h3 className="text-xl font-black uppercase tracking-wider mb-2 text-green-500">{title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{description}</p>

                <div className="flex justify-between items-center border-t border-gray-800 pt-4 text-xs font-bold uppercase text-white">
                    <div className="flex flex-col">
                        <span className="text-gray-500">Calories</span>
                        <span className="text-lg">{calories}</span>
                    </div>
                    <div className="flex flex-col text-right">
                        <span className="text-gray-500">Protein</span>
                        <span className="text-lg">{protein}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
