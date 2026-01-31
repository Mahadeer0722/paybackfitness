'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, TrendingDown, Info, X, Menu, Calculator, Trash2, Home } from 'lucide-react';
import { useState } from 'react';

const menuItems = [
    { id: 'home', label: 'Home', icon: Home, color: 'text-purple-500' },
    { id: 'weight-loss', label: 'Weight Loss', icon: TrendingDown, color: 'text-green-500' },
    { id: 'weight-gain', label: 'Weight Gain', icon: TrendingUp, color: 'text-blue-500' },
    { id: 'mandatory', label: 'Mandatory', icon: Info, color: 'text-yellow-500' },
];

interface SidebarProps {
    onSelect: (id: string) => void;
    trackerItems?: { name: string; calories: number }[];
    onClearTracker?: () => void;
}

export default function Sidebar({ onSelect, trackerItems = [], onClearTracker }: SidebarProps) {
    const [isOpen, setIsOpen] = useState(false);

    const totalCalories = trackerItems.reduce((acc, item) => acc + item.calories, 0);

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="fixed top-4 left-4 z-50 p-2 bg-secondary rounded-full md:hidden text-white"
            >
                <Menu />
            </button>

            <motion.div
                className={`fixed inset-y-0 left-0 z-40 bg-black/60 backdrop-blur-xl border-r border-white/10 w-80 p-6 shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-20 lg:hover:w-80 lg:group'
                    }`}
                onMouseEnter={() => setIsOpen(true)}
                onMouseLeave={() => setIsOpen(false)}
            >
                <div className="flex items-center justify-between mb-8">
                    <h2 className={`font-black text-xl italic text-primary overflow-hidden whitespace-nowrap transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'lg:opacity-0 lg:group-hover:opacity-100'}`}>
                        OPTIONS
                    </h2>
                    <button onClick={() => setIsOpen(false)} className="lg:hidden text-gray-400 hover:text-white">
                        <X />
                    </button>
                </div>

                <nav className="space-y-4 mb-auto">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => {
                                onSelect(item.id);
                                if (window.innerWidth < 1024) setIsOpen(false);
                            }}
                            className="flex items-center w-full p-3 rounded-xl hover:bg-gray-800 transition-colors group/item"
                        >
                            <item.icon className={`w-6 h-6 ${item.color}`} />
                            <span className={`ml-4 font-bold uppercase tracking-wider text-sm transition-opacity duration-300 whitespace-nowrap ${isOpen ? 'opacity-100' : 'lg:opacity-0 lg:group-hover:opacity-100'}`}>
                                {item.label}
                            </span>
                        </button>
                    ))}
                </nav>

                {/* Calorie Calculator Section */}
                <div className={`mt-8 border-t border-gray-800 pt-6 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'lg:opacity-0 lg:group-hover:opacity-100'}`}>
                    <div className="flex items-center justify-between mb-4 text-white">
                        <div className="flex items-center">
                            <Calculator className="w-5 h-5 text-primary mr-2" />
                            <span className="font-bold uppercase tracking-wider text-sm">Daily Count</span>
                        </div>
                        {trackerItems.length > 0 && onClearTracker && (
                            <button onClick={onClearTracker} className="text-gray-500 hover:text-red-500 transition-colors">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    <div className="bg-secondary/50 rounded-xl p-4 border border-white/5">
                        <div className="flex justify-between items-end mb-2">
                            <span className="text-gray-400 text-xs font-bold uppercase">Total Calories</span>
                            <span className="text-2xl font-black text-white">{totalCalories}</span>
                        </div>

                        {trackerItems.length > 0 ? (
                            <div className="space-y-2 mt-4 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                                {trackerItems.map((item, idx) => (
                                    <div key={idx} className="flex justify-between text-xs text-gray-300 border-b border-gray-800 pb-1">
                                        <span className="truncate max-w-[120px]">{item.name}</span>
                                        <span className="font-mono text-green-500">+{item.calories}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-xs text-gray-600 italic mt-2 text-center">Add food from Diet Plan</p>
                        )}
                    </div>
                </div>
            </motion.div>

            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-30 lg:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
}
