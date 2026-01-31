'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';

export default function SignIn() {
    const router = useRouter();
    const [role, setRole] = useState<'user' | 'admin'>('user');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (role === 'user' && name && email) {
            localStorage.setItem('workoutpro_user', JSON.stringify({ name, email, role: 'user' }));
            router.push('/dashboard');
        } else if (role === 'admin') {
            if (email === 'mahadeer123@gmail.com' && password === '1234') {
                localStorage.setItem('workoutpro_user', JSON.stringify({ name: 'Admin', email, role: 'admin' }));
                router.push('/admin/dashboard');
            } else {
                alert('Invalid Admin Credentials');
            }
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center bg-background text-foreground p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md p-8 rounded-2xl bg-secondary border border-gray-800 shadow-2xl shadow-red-900/20"
            >
                <h2 className="text-3xl font-black text-center mb-6 tracking-wide">
                    <span className="text-primary">JOIN</span> THE SQUAD
                </h2>

                {/* Role Toggle */}
                <div className="flex bg-black/50 p-1 rounded-lg mb-8">
                    <button
                        onClick={() => setRole('user')}
                        className={`flex-1 py-2 text-sm font-bold uppercase tracking-wider rounded-md transition-all ${role === 'user' ? 'bg-primary text-white shadow-lg' : 'text-gray-400 hover:text-white'
                            }`}
                    >
                        User
                    </button>
                    <button
                        onClick={() => setRole('admin')}
                        className={`flex-1 py-2 text-sm font-bold uppercase tracking-wider rounded-md transition-all ${role === 'admin' ? 'bg-white text-black shadow-lg' : 'text-gray-400 hover:text-white'
                            }`}
                    >
                        Admin
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {role === 'user' && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                            <label htmlFor="name" className="block text-sm font-bold uppercase tracking-wider mb-2 text-gray-400">
                                Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors"
                                placeholder="YOUR NAME"
                                required={role === 'user'}
                            />
                        </motion.div>
                    )}

                    <div>
                        <label htmlFor="email" className="block text-sm font-bold uppercase tracking-wider mb-2 text-gray-400">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors"
                            placeholder="YOUR@EMAIL.COM"
                            required
                        />
                    </div>

                    {role === 'admin' && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                            <label htmlFor="password" className="block text-sm font-bold uppercase tracking-wider mb-2 text-gray-400">
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-white focus:outline-none transition-colors"
                                placeholder="••••••••"
                                required={role === 'admin'}
                            />
                        </motion.div>
                    )}

                    <Button type="submit" className={`w-full ${role === 'admin' ? 'bg-white text-black hover:bg-gray-200' : ''}`}>
                        {role === 'user' ? 'Complete Sign In' : 'Admin Login'}
                    </Button>
                </form>
            </motion.div>
        </main>
    );
}
