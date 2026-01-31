'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, ChevronDown, ChevronUp, Activity, Check } from 'lucide-react';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function PaybackCalculator() {
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState<'male' | 'female'>('male');
    const [showResults, setShowResults] = useState(false);
    const [activeGoal, setActiveGoal] = useState<'loss' | 'gain' | null>(null);
    const [userEmail, setUserEmail] = useState<string | null>(null);

    // Results State
    const [results, setResults] = useState<{ maintenance: number; bodyFat: string } | null>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('workoutpro_user');
        if (storedUser) {
            const user = JSON.parse(storedUser);
            setUserEmail(user.email);
        }
    }, []);

    const handleCalculate = async () => {
        if (!height || !weight || !age) return;

        // Mifflin-St Jeor Equation
        let bmr = 10 * parseFloat(weight) + 6.25 * parseFloat(height) - 5 * parseFloat(age);
        if (gender === 'male') bmr += 5;
        else bmr -= 161;

        // BMI Calculation
        const heightInMeters = parseFloat(height) / 100;
        const bmi = parseFloat(weight) / (heightInMeters * heightInMeters);

        // Body Fat Calculation (Deurenberg formula)
        // Sex: 1 for male, 0 for female
        const sexFactor = gender === 'male' ? 1 : 0;
        const bodyFat = (1.20 * bmi) + (0.23 * parseFloat(age)) - (10.8 * sexFactor) - 5.4;

        // Assuming Moderate Activity (1.55) as baseline for "Maintenance"
        const maintenance = Math.round(bmr * 1.55);

        const newResults = { maintenance, bodyFat: bodyFat.toFixed(1) };
        setResults(newResults);
        setShowResults(true);

        // Log to Firebase
        try {
            await addDoc(collection(db, 'calculator_logs'), {
                height,
                weight,
                age,
                gender,
                maintenance,
                bodyFat: newResults.bodyFat,
                email: userEmail || 'Guest',
                timestamp: serverTimestamp()
            });
        } catch (error) {
            console.error("Error logging calculation:", error);
        }
    };

    const maintenance = results?.maintenance || 0;

    const calorieOptions = {
        loss: [
            { label: '0.25 kg/week', calories: maintenance - 275 },
            { label: '0.5 kg/week', calories: maintenance - 550 },
            { label: '1 kg/week', calories: maintenance - 1100 },
        ],
        gain: [
            { label: '0.25 kg/week', calories: maintenance + 275 },
            { label: '0.5 kg/week', calories: maintenance + 550 },
            { label: '1 kg/week', calories: maintenance + 1100 },
        ]
    };

    return (
        <div className="bg-secondary/30 border border-gray-800 rounded-3xl p-8 mb-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />

            <div className="relative z-10">
                <div className="flex items-center mb-8">
                    <div className="p-3 bg-primary/20 rounded-xl mr-4">
                        <Calculator className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black uppercase tracking-wide text-white">Payback Calculator</h2>
                        <p className="text-gray-400 text-sm font-bold">Calculate your daily calorie needs for free</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Inputs */}
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Gender</label>
                                <div className="flex bg-black/50 p-1 rounded-lg">
                                    <button
                                        onClick={() => setGender('male')}
                                        className={`flex-1 py-2 text-xs font-bold uppercase rounded-md transition-all ${gender === 'male' ? 'bg-primary text-white' : 'text-gray-400 hover:text-white'}`}
                                    >
                                        Male
                                    </button>
                                    <button
                                        onClick={() => setGender('female')}
                                        className={`flex-1 py-2 text-xs font-bold uppercase rounded-md transition-all ${gender === 'female' ? 'bg-primary text-white' : 'text-gray-400 hover:text-white'}`}
                                    >
                                        Female
                                    </button>
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Age</label>
                                <input
                                    type="number"
                                    value={age}
                                    onChange={(e) => setAge(e.target.value)}
                                    className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:border-primary focus:outline-none placeholder-gray-600 font-mono"
                                    placeholder="25"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Height (cm)</label>
                                <input
                                    type="number"
                                    value={height}
                                    onChange={(e) => setHeight(e.target.value)}
                                    className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:border-primary focus:outline-none placeholder-gray-600 font-mono"
                                    placeholder="175"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Weight (kg)</label>
                                <input
                                    type="number"
                                    value={weight}
                                    onChange={(e) => setWeight(e.target.value)}
                                    className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:border-primary focus:outline-none placeholder-gray-600 font-mono"
                                    placeholder="75"
                                />
                            </div>
                        </div>

                        <button
                            onClick={handleCalculate}
                            disabled={!height || !weight || !age}
                            className="w-full py-4 bg-white text-black font-black uppercase tracking-wider rounded-xl hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Calculate
                        </button>
                    </div>

                    {/* Results */}
                    <div className="bg-black/30 rounded-2xl p-6 border border-white/5 flex flex-col justify-center">
                        {!showResults ? (
                            <div className="text-center text-gray-500">
                                <Activity className="w-12 h-12 mx-auto mb-4 opacity-20" />
                                <p className="text-sm font-bold uppercase">Enter details to see results</p>
                            </div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                            >
                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
                                        <p className="text-gray-400 text-xs font-bold uppercase mb-2">Maintenance</p>
                                        <h3 className="text-3xl font-black text-white">{results?.maintenance || 0} <span className="text-base text-gray-500">kcal</span></h3>
                                    </div>
                                    <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
                                        <p className="text-gray-400 text-xs font-bold uppercase mb-2">Est. Body Fat</p>
                                        <h3 className="text-3xl font-black text-primary">{results?.bodyFat || 0}<span className="text-xl">%</span></h3>
                                    </div>
                                </div>

                                <div className="flex gap-2 mb-6">
                                    <button
                                        onClick={() => setActiveGoal('loss')}
                                        className={`flex-1 py-3 px-4 rounded-xl border-2 font-bold text-xs uppercase transition-all ${activeGoal === 'loss' ? 'border-green-500 bg-green-500/10 text-green-500' : 'border-gray-800 text-gray-500 hover:border-gray-600'}`}
                                    >
                                        Weight Loss
                                    </button>
                                    <button
                                        onClick={() => setActiveGoal('gain')}
                                        className={`flex-1 py-3 px-4 rounded-xl border-2 font-bold text-xs uppercase transition-all ${activeGoal === 'gain' ? 'border-blue-500 bg-blue-500/10 text-blue-500' : 'border-gray-800 text-gray-500 hover:border-gray-600'}`}
                                    >
                                        Weight Gain
                                    </button>
                                </div>

                                <AnimatePresence mode="wait">
                                    {activeGoal && results && (
                                        <motion.div
                                            key={activeGoal}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="space-y-3"
                                        >
                                            {activeGoal === 'loss' ? (
                                                [
                                                    { label: '0.25 kg/week', calories: results.maintenance - 275 },
                                                    { label: '0.5 kg/week', calories: results.maintenance - 550 },
                                                    { label: '1 kg/week', calories: results.maintenance - 1100 },
                                                ].map((option, idx) => (
                                                    <div key={idx} className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5">
                                                        <span className="text-sm font-bold text-gray-300">{option.label}</span>
                                                        <span className="font-mono font-bold text-green-400">
                                                            {option.calories} kcal
                                                        </span>
                                                    </div>
                                                ))
                                            ) : (
                                                [
                                                    { label: '0.25 kg/week', calories: results.maintenance + 275 },
                                                    { label: '0.5 kg/week', calories: results.maintenance + 550 },
                                                    { label: '1 kg/week', calories: results.maintenance + 1100 },
                                                ].map((option, idx) => (
                                                    <div key={idx} className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5">
                                                        <span className="text-sm font-bold text-gray-300">{option.label}</span>
                                                        <span className="font-mono font-bold text-blue-400">
                                                            {option.calories} kcal
                                                        </span>
                                                    </div>
                                                ))
                                            )}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
