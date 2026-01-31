'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { db } from '@/lib/firebase';
import { collection, getDocs, Timestamp } from 'firebase/firestore';
import Sidebar from '@/components/layout/Sidebar'; // Assuming we want a sidebar, or maybe just a simple layout
import { Users, DollarSign, TrendingUp, ShoppingBag, Calculator } from 'lucide-react';

interface Purchase {
    id: string;
    email: string;
    name: string;
    plan: string;
    amount: number;
    timestamp: Timestamp;
}

interface CalcLog {
    id: string;
    email: string;
    height: string;
    weight: string;
    age: string;
    gender: string;
    maintenance: number;
    bodyFat: string;
    timestamp: Timestamp;
}

export default function AdminDashboard() {
    const router = useRouter();
    const [purchases, setPurchases] = useState<Purchase[]>([]);
    const [calcLogs, setCalcLogs] = useState<CalcLog[]>([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalSales: 0,
        totalRevenue: 0,
        todaySales: 0
    });

    useEffect(() => {
        const checkAdmin = () => {
            const storedUser = localStorage.getItem('workoutpro_user');
            if (!storedUser) {
                router.push('/signin');
                return false;
            }
            const user = JSON.parse(storedUser);
            if (user.role !== 'admin') {
                router.push('/dashboard');
                return false;
            }
            return true;
        };

        if (checkAdmin()) {
            fetchPurchases();
        }
    }, []);

    const fetchPurchases = async () => {
        try {
            const querySnapshot = await getDocs(collection(db, 'purchases'));
            const purchaseList: Purchase[] = [];
            let revenue = 0;
            let salesToday = 0;

            // Start of today
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            querySnapshot.forEach((doc) => {
                const data = doc.data() as Omit<Purchase, 'id'>;
                purchaseList.push({ id: doc.id, ...data });
                revenue += data.amount || 29.99; // Fallback incase amount is missing

                if (data.timestamp && data.timestamp.toDate() >= today) {
                    salesToday++;
                }
            });

            // Sort by latest
            purchaseList.sort((a, b) => b.timestamp?.seconds - a.timestamp?.seconds);

            setPurchases(purchaseList);
            setStats({
                totalSales: purchaseList.length,
                totalRevenue: revenue,
                todaySales: salesToday
            });

            // Fetch Calculator Logs
            const logsSnapshot = await getDocs(collection(db, 'calculator_logs'));
            const logsList: CalcLog[] = [];
            logsSnapshot.forEach((doc) => {
                const data = doc.data() as Omit<CalcLog, 'id'>;
                logsList.push({ id: doc.id, ...data });
            });
            logsList.sort((a, b) => (b.timestamp?.seconds || 0) - (a.timestamp?.seconds || 0));
            setCalcLogs(logsList);
        } catch (error) {
            console.error("Error fetching purchases: ", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background text-foreground flex">
            {/* Simple Admin Header/Nav could go here */}

            <main className="flex-1 p-8 overflow-y-auto">
                <header className="mb-12">
                    <h1 className="text-4xl font-black uppercase tracking-tighter mb-2">
                        <span className="text-primary">ADMIN</span> DASHBOARD
                    </h1>
                    <p className="text-gray-400 font-bold tracking-wide">
                        OVERVIEW & ANALYTICS
                    </p>
                </header>

                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                    </div>
                ) : (
                    <>
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-secondary p-6 rounded-2xl border border-gray-800"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-gray-400 font-bold uppercase text-sm">Total Revenue</h3>
                                    <DollarSign className="text-green-500 w-6 h-6" />
                                </div>
                                <p className="text-4xl font-black text-white">${stats.totalRevenue.toFixed(2)}</p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="bg-secondary p-6 rounded-2xl border border-gray-800"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-gray-400 font-bold uppercase text-sm">Total Sales</h3>
                                    <ShoppingBag className="text-primary w-6 h-6" />
                                </div>
                                <p className="text-4xl font-black text-white">{stats.totalSales}</p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="bg-secondary p-6 rounded-2xl border border-gray-800"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-gray-400 font-bold uppercase text-sm">Sold Today</h3>
                                    <TrendingUp className="text-blue-500 w-6 h-6" />
                                </div>
                                <p className="text-4xl font-black text-white">{stats.todaySales}</p>
                            </motion.div>
                        </div>

                        {/* Recent Transactions Table */}
                        <div className="bg-secondary rounded-2xl border border-gray-800 overflow-hidden mb-12">
                            <div className="p-6 border-b border-gray-800">
                                <h3 className="text-xl font-bold uppercase tracking-wide text-white">Recent Transactions</h3>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-black/50">
                                        <tr className="text-left text-xs font-bold uppercase text-gray-500">
                                            <th className="px-6 py-4">Customer</th>
                                            <th className="px-6 py-4">Email</th>
                                            <th className="px-6 py-4">Plan</th>
                                            <th className="px-6 py-4">Date</th>
                                            <th className="px-6 py-4 text-right">Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-800">
                                        {purchases.map((purchase) => (
                                            <tr key={purchase.id} className="hover:bg-white/5 transition-colors text-sm">
                                                <td className="px-6 py-4 font-medium text-white">{purchase.name || 'Unknown'}</td>
                                                <td className="px-6 py-4 text-gray-300">{purchase.email}</td>
                                                <td className="px-6 py-4">
                                                    <span className="px-2 py-1 bg-green-900/30 text-green-400 rounded text-xs font-bold uppercase">
                                                        {purchase.plan.replace('_', ' ')}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-gray-400">
                                                    {purchase.timestamp?.toDate().toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4 text-right font-bold text-white">
                                                    ${purchase.amount}
                                                </td>
                                            </tr>
                                        ))}
                                        {purchases.length === 0 && (
                                            <tr>
                                                <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                                    No transactions found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Calculator Logs Table */}
                        <div className="bg-secondary rounded-2xl border border-gray-800 overflow-hidden">
                            <div className="p-6 border-b border-gray-800 flex items-center">
                                <Calculator className="w-5 h-5 text-primary mr-3" />
                                <h3 className="text-xl font-bold uppercase tracking-wide text-white">Calculator Usage</h3>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-black/50">
                                        <tr className="text-left text-xs font-bold uppercase text-gray-500">
                                            <th className="px-6 py-4">User</th>
                                            <th className="px-6 py-4">Details</th>
                                            <th className="px-6 py-4">Result</th>
                                            <th className="px-6 py-4">Body Fat</th>
                                            <th className="px-6 py-4 text-right">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-800">
                                        {calcLogs.map((log) => (
                                            <tr key={log.id} className="hover:bg-white/5 transition-colors text-sm">
                                                <td className="px-6 py-4 text-gray-300">{log.email}</td>
                                                <td className="px-6 py-4 text-gray-400 text-xs">
                                                    {log.height}cm • {log.weight}kg • {log.age}yr • {log.gender}
                                                </td>
                                                <td className="px-6 py-4 font-bold text-white">
                                                    {log.maintenance} kcal
                                                </td>
                                                <td className="px-6 py-4 font-bold text-primary">
                                                    {log.bodyFat}%
                                                </td>
                                                <td className="px-6 py-4 text-right text-gray-500">
                                                    {log.timestamp?.toDate().toLocaleString()}
                                                </td>
                                            </tr>
                                        ))}
                                        {calcLogs.length === 0 && (
                                            <tr>
                                                <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                                    No calculator usage logs found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}
            </main>
        </div>
    );
}
