'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, ShoppingCart, Activity, Utensils, CheckCircle, TrendingUp } from 'lucide-react';
import Sidebar from '@/components/layout/Sidebar';
import WorkoutCard from '@/components/dashboard/WorkoutCard';
import DietCard from '@/components/dashboard/DietCard';
import PaybackCalculator from '@/components/dashboard/PaybackCalculator';
import Button from '@/components/ui/Button';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

interface User {
    name: string;
    email: string;
}

// Full Content Data
const fullContent = {
    'weight-loss': {
        workouts: [
            { title: 'HIIT Cardio', imageSrc: '/images/burpees.png', sets: '4', reps: '45 sec', description: 'High intensity interval training to burn fat fast.' },
            { title: 'Treadmill Run', imageSrc: '/images/treadmill.png', sets: '1', reps: '30 min', description: 'Steady state cardio for endurance.' },
            { title: 'Jump Rope', imageSrc: '/images/burpees.png', sets: '5', reps: '1 min', description: 'Intense cardio session for calorie burning.' },
            { title: 'Burpees', imageSrc: '/images/burpees.png', sets: '3', reps: '15', description: 'Full body calorie torching exercise.' },
            { title: 'Squats', imageSrc: '/images/squats.png', sets: '4', reps: '20', description: 'High rep leg work for metabolic boost.' },
            { title: 'Mountain Climbers', imageSrc: '/images/plank.png', sets: '4', reps: '45 sec', description: 'Core and cardio focused movement.' },
            { title: 'Plank', imageSrc: '/images/plank.png', sets: '3', reps: '1 min', description: 'Static holds for core stability.' },
            { title: 'Lunges', imageSrc: '/images/lunges.png', sets: '3', reps: '15/leg', description: 'Unilateral training for balance and tone.' },
            { title: 'Cycling Sprints', imageSrc: '/images/cycling.png', sets: '10', reps: '30 sec', description: 'High resistance interval sprints.' },
            { title: 'Walking Lunges', imageSrc: '/images/lunges.png', sets: '3', reps: '20 steps', description: 'Dynamic movement for fat loss.' },
            { title: 'Yoga Flow', imageSrc: '/images/yoga_pose.png', sets: '1', reps: '20 min', description: 'Recovery and flexibility session.' },
            { title: 'Pushups', imageSrc: '/images/pushups.png', sets: '3', reps: '15', description: 'Upper body endurance builder.' },
            { title: 'Jumping Jacks', imageSrc: '/images/burpees.png', sets: '3', reps: '50', description: 'Classic cardio warmup.' },
            { title: 'Stair Master', imageSrc: '/images/treadmill.png', sets: '1', reps: '20 min', description: 'Glute focused cardio.' },
            { title: 'Box Jumps', imageSrc: '/images/squats.png', sets: '3', reps: '12', description: 'Explosive power movement.' },
            { title: 'Side Plank', imageSrc: '/images/plank.png', sets: '3', reps: '45 sec', description: 'Oblique targeting core work.' },
            { title: 'Russian Twists', imageSrc: '/images/plank.png', sets: '3', reps: '20', description: 'Rotational core strength.' },
            { title: 'Leg Raises', imageSrc: '/images/plank.png', sets: '3', reps: '15', description: 'Lower abs focus.' },
            { title: 'Incline Walk', imageSrc: '/images/treadmill.png', sets: '1', reps: '40 min', description: 'Low impact fat burning zone.' },
            { title: 'Shadow Boxing', imageSrc: '/images/burpees.png', sets: '5', reps: '3 min', description: 'High energy cardio functional training.' }
        ],
        diet: [
            { title: 'Kale Quinoa Salad', imageSrc: '/images/healthy_salad.png', calories: '350', protein: '12g', description: 'Nutrient dense salad with lemon vinaigrette.' },
            { title: 'Grilled Chicken', imageSrc: '/images/steak_meal.png', calories: '400', protein: '45g', description: 'Lean protein source for muscle retention.' },
            { title: 'Oatmeal & Berries', imageSrc: '/images/healthy_salad.png', calories: '300', protein: '8g', description: 'Complex carbs for sustained energy.' },
            { title: 'Green Smoothie', imageSrc: '/images/healthy_salad.png', calories: '250', protein: '15g', description: 'Spinach, apple, and protein powder blend.' },
            { title: 'Egg White Omelet', imageSrc: '/images/steak_meal.png', calories: '200', protein: '20g', description: 'Low calorie high protein breakfast.' },
            { title: 'Tuna Salad', imageSrc: '/images/healthy_salad.png', calories: '320', protein: '30g', description: 'Omega-3 rich light lunch option.' },
            { title: 'Greek Yogurt', imageSrc: '/images/healthy_salad.png', calories: '150', protein: '18g', description: 'Probiotic rich snack.' },
            { title: 'Avocado Toast', imageSrc: '/images/healthy_salad.png', calories: '350', protein: '8g', description: 'Healthy fats and fiber.' },
            { title: 'Grilled Salmon', imageSrc: '/images/steak_meal.png', calories: '450', protein: '40g', description: 'Essential fatty acids for metabolism.' },
            { title: 'Veggie Stir Fry', imageSrc: '/images/healthy_salad.png', calories: '300', protein: '10g', description: 'Vitamin packed dinner.' },
            { title: 'Protein Shake', imageSrc: '/images/healthy_salad.png', calories: '180', protein: '25g', description: 'Quick post-workout recovery.' },
            { title: 'Apple & Almonds', imageSrc: '/images/healthy_salad.png', calories: '200', protein: '5g', description: 'Crunchy satisfying snack.' },
            { title: 'Turkey Wrap', imageSrc: '/images/steak_meal.png', calories: '380', protein: '28g', description: 'Lean lunch on the go.' },
            { title: 'Cottage Cheese', imageSrc: '/images/healthy_salad.png', calories: '120', protein: '14g', description: 'Slow digesting casein protein.' },
            { title: 'Lentil Soup', imageSrc: '/images/healthy_salad.png', calories: '250', protein: '12g', description: 'Hearty plant-based meal.' },
            { title: 'Shrimp Skewers', imageSrc: '/images/steak_meal.png', calories: '280', protein: '35g', description: 'Low fat protein source.' },
            { title: 'Chia Pudding', imageSrc: '/images/healthy_salad.png', calories: '220', protein: '8g', description: 'Fiber rich breakfast or dessert.' },
            { title: 'Hummus & Veggies', imageSrc: '/images/healthy_salad.png', calories: '180', protein: '6g', description: 'Savory afternoon snack.' },
            { title: 'Black Coffee', imageSrc: '/images/healthy_salad.png', calories: '5', protein: '0g', description: 'Metabolism booster.' },
            { title: 'Water & Lemon', imageSrc: '/images/healthy_salad.png', calories: '0', protein: '0g', description: 'Hydration key to weight loss.' }
        ]
    },
    'weight-gain': {
        workouts: [
            { title: 'Bench Press', imageSrc: '/images/bench_press.png', sets: '4', reps: '8-12', description: 'Compound chest exercise for building mass.' },
            { title: 'Incline Bench', imageSrc: '/images/bench_press.png', sets: '3', reps: '8-10', description: 'Upper chest targeting.' },
            { title: 'Bicep Curl', imageSrc: '/images/bicep_curl.png', sets: '3', reps: '12-15', description: 'Isolation exercise for bigger arms.' },
            { title: 'Hammer Curls', imageSrc: '/images/bicep_curl.png', sets: '3', reps: '12', description: 'Brachialis focus for arm width.' },
            { title: 'Deadlift', imageSrc: '/images/deadlift.png', sets: '5', reps: '5', description: 'King of mass building exercises.' },
            { title: 'Romanian Deadlift', imageSrc: '/images/deadlift.png', sets: '4', reps: '10', description: 'Hamstring and glute builder.' },
            { title: 'Overhead Press', imageSrc: '/images/shoulder_press.png', sets: '4', reps: '8-10', description: 'Builds massive shoulders and core stability.' },
            { title: 'Lateral Raises', imageSrc: '/images/shoulder_press.png', sets: '4', reps: '15', description: 'Cap your delts for width.' },
            { title: 'Squats', imageSrc: '/images/squats.png', sets: '5', reps: '5-8', description: 'Heavy leg compound movement.' },
            { title: 'Front Squats', imageSrc: '/images/squats.png', sets: '3', reps: '8-10', description: 'Quad focused squat variation.' },
            { title: 'Leg Press', imageSrc: '/images/leg_press.png', sets: '4', reps: '12-15', description: 'Volume leg training without back load.' },
            { title: 'Lat Pulldown', imageSrc: '/images/lat_pulldown.png', sets: '4', reps: '10-12', description: 'Back width builder.' },
            { title: 'Pullups', imageSrc: '/images/pullups.png', sets: '3', reps: 'Max', description: 'Bodyweight back strength.' },
            { title: 'Barbell Rows', imageSrc: '/images/deadlift.png', sets: '4', reps: '8-10', description: 'Back thickness and density.' },
            { title: 'Dips', imageSrc: '/images/pushups.png', sets: '3', reps: '12', description: 'Tricep and lower chest mass.' },
            { title: 'Tricep Extensions', imageSrc: '/images/shoulder_press.png', sets: '3', reps: '15', description: 'Isolation for arm size.' },
            { title: 'Calf Raises', imageSrc: '/images/leg_press.png', sets: '5', reps: '20', description: 'Lower leg development.' },
            { title: 'Shrugs', imageSrc: '/images/deadlift.png', sets: '4', reps: '15', description: 'Trap builder for a thick neck.' },
            { title: 'Cable Flys', imageSrc: '/images/bench_press.png', sets: '3', reps: '15', description: 'Chest isolation and squeeze.' },
            { title: 'Face Pulls', imageSrc: '/images/shoulder_press.png', sets: '3', reps: '15', description: 'Rear delt and posture health.' }
        ],
        diet: [
            { title: 'Steak & Potatoes', imageSrc: '/images/steak_meal.png', calories: '800', protein: '60g', description: 'High calorie meal for mass gain.' },
            { title: 'Chicken & Rice', imageSrc: '/images/steak_meal.png', calories: '600', protein: '50g', description: 'Bodybuilding staple meal.' },
            { title: 'Mass Gainer Shake', imageSrc: '/images/healthy_salad.png', calories: '1000', protein: '60g', description: 'Liquid calories for hard gainers.' },
            { title: 'Eggs & Bacon', imageSrc: '/images/steak_meal.png', calories: '700', protein: '35g', description: 'High fat protein breakfast.' },
            { title: 'Pasta Bolognese', imageSrc: '/images/steak_meal.png', calories: '900', protein: '45g', description: 'Carb dense dinner.' },
            { title: 'Peanut Butter Toast', imageSrc: '/images/healthy_salad.png', calories: '500', protein: '18g', description: 'Calorie dense snack.' },
            { title: 'Beef Burger', imageSrc: '/images/steak_meal.png', calories: '850', protein: '45g', description: 'Red meat for creatine and mass.' },
            { title: 'Whole Milk', imageSrc: '/images/healthy_salad.png', calories: '300', protein: '16g', description: 'Easy calories with meals.' },
            { title: 'Oats & Whey', imageSrc: '/images/healthy_salad.png', calories: '600', protein: '40g', description: 'Complex carb pre-workout.' },
            { title: 'Salmon & Quinoa', imageSrc: '/images/steak_meal.png', calories: '750', protein: '50g', description: 'Healthy fats and protein.' },
            { title: 'Greek Yogurt & Honey', imageSrc: '/images/healthy_salad.png', calories: '400', protein: '25g', description: 'Gut health and protein.' },
            { title: 'Trail Mix', imageSrc: '/images/healthy_salad.png', calories: '500', protein: '12g', description: 'Nuts and dried fruit energy.' },
            { title: 'Cottage Cheese', imageSrc: '/images/healthy_salad.png', calories: '300', protein: '30g', description: 'Overnight recovery protein.' },
            { title: 'Banana & PB', imageSrc: '/images/healthy_salad.png', calories: '350', protein: '8g', description: 'Quick energy booster.' },
            { title: 'Protein Bar', imageSrc: '/images/steak_meal.png', calories: '300', protein: '25g', description: 'On the go nutrition.' },
            { title: 'Sweet Potato & Beef', imageSrc: '/images/steak_meal.png', calories: '650', protein: '45g', description: 'Clean bulking meal.' },
            { title: 'Chocolate Milk', imageSrc: '/images/healthy_salad.png', calories: '250', protein: '12g', description: 'Post-workout glycogen recovery.' },
            { title: 'Avocado Bagel', imageSrc: '/images/healthy_salad.png', calories: '550', protein: '15g', description: 'Healthy fats.' },
            { title: 'Burrito Bowl', imageSrc: '/images/steak_meal.png', calories: '900', protein: '55g', description: 'Calorie powerhouse.' },
            { title: 'Casein Pudding', imageSrc: '/images/healthy_salad.png', calories: '250', protein: '25g', description: 'Nighttime muscle fuel.' }
        ]
    },
    'mandatory': {
        workouts: [
            { title: 'Warm Up', imageSrc: '/images/bench_press.png', sets: '1', reps: '10 min', description: 'Essential dynamic stretching routine.' },
            { title: 'Cool Down', imageSrc: '/images/bicep_curl.png', sets: '1', reps: '5 min', description: 'Static stretching to prevent injury.' },
            { title: 'Foam Rolling', imageSrc: '/images/leg_press.png', sets: '1', reps: '15 min', description: 'Myofascial release for recovery.' },
            { title: 'Mobility Work', imageSrc: '/images/yoga_pose.png', sets: '1', reps: '20 min', description: 'Joint health maintenance.' }
        ],
        diet: []
    }
};

export default function Dashboard() {
    const [user, setUser] = useState<User | null>(null);
    const [activeCategory, setActiveCategory] = useState<string>('home');
    const [activeTab, setActiveTab] = useState<'workout' | 'diet'>('workout');
    const [purchasedPlans, setPurchasedPlans] = useState<Record<string, boolean>>({ 'mandatory': true });
    const [showConfirmModal, setShowConfirmModal] = useState(false);

    const [trackerItems, setTrackerItems] = useState<{ name: string; calories: number }[]>([]);

    useEffect(() => {
        const storedUser = localStorage.getItem('workoutpro_user');
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);

            // Load user-specific purchases
            const storageKey = `workoutpro_purchases_${parsedUser.email}`;
            const storedPurchases = localStorage.getItem(storageKey);
            if (storedPurchases) {
                setPurchasedPlans(JSON.parse(storedPurchases));
            }
        }
    }, []);

    const handlePurchase = async () => {
        setShowConfirmModal(false);
        setPurchasedPlans(prev => {
            const newPlans = { ...prev, [activeCategory]: true, 'all_access': true };

            // Save to localStorage if user exists
            if (user) {
                const storageKey = `workoutpro_purchases_${user.email}`;
                localStorage.setItem(storageKey, JSON.stringify(newPlans));

                // Save to Firestore
                try {
                    addDoc(collection(db, 'purchases'), {
                        email: user.email,
                        name: user.name,
                        plan: 'all_access', // Since single payment unlocks everything
                        amount: 29.99,
                        timestamp: serverTimestamp(),
                        categoryTriggered: activeCategory
                    });
                } catch (error) {
                    console.error("Error adding document: ", error);
                }
            }

            return newPlans;
        });
        setActiveTab('workout'); // Reset tab on purchase
    };

    const handleAddToTracker = (itemTitle: string, calories: number) => {
        setTrackerItems(prev => [...prev, { name: itemTitle, calories }]);
    };

    const isUnlocked = purchasedPlans['all_access'] || purchasedPlans[activeCategory];
    const categoryData = fullContent[activeCategory as keyof typeof fullContent] || { workouts: [], diet: [] };
    const displayItems = activeTab === 'workout' ? categoryData.workouts : categoryData.diet;

    // Preview Data: 4 Workouts + 1 Diet
    const previewWorkouts = categoryData.workouts.slice(0, 4);
    const previewDiet = categoryData.diet.slice(0, 1);

    return (
        <div className="min-h-screen bg-background text-foreground flex overflow-hidden">
            <Sidebar
                onSelect={(id) => { setActiveCategory(id); setActiveTab('workout'); }}
                trackerItems={trackerItems}
                onClearTracker={() => setTrackerItems([])}
            />

            <main className="flex-1 lg:ml-20 transition-all duration-300 p-8 pt-20 lg:pt-8 w-full overflow-y-scroll h-screen">
                <header className="mb-12 flex justify-between items-end">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
                            <span className="text-primary">PAYBACK</span> FITNESS
                        </h1>
                        {user && (
                            <p className="text-gray-400 mt-2 font-bold tracking-wide">
                                WELCOME BACK, <span className="text-white">{user.name}</span>
                            </p>
                        )}
                    </div>
                </header>

                <section className="relative min-h-[50vh] pb-20">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 border-b border-gray-800 pb-4">
                        <h2 className="text-3xl font-bold uppercase tracking-widest text-white mb-4 md:mb-0">
                            {activeCategory.replace('-', ' ')}
                        </h2>

                        {/* Tab Switcher - Only show for Categories, NOT Home */}
                        {isUnlocked && activeCategory !== 'mandatory' && activeCategory !== 'home' && (
                            <div className="flex space-x-4 bg-secondary p-1 rounded-lg">
                                <button
                                    onClick={() => setActiveTab('workout')}
                                    className={`flex items-center px-4 py-2 rounded-md font-bold text-sm transition-all ${activeTab === 'workout' ? 'bg-primary text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                                >
                                    <Activity className="w-4 h-4 mr-2" /> WORKOUTS
                                </button>
                                <button
                                    onClick={() => setActiveTab('diet')}
                                    className={`flex items-center px-4 py-2 rounded-md font-bold text-sm transition-all ${activeTab === 'diet' ? 'bg-green-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                                >
                                    <Utensils className="w-4 h-4 mr-2" /> DIET PLAN
                                </button>
                            </div>
                        )}
                    </div>

                    <AnimatePresence mode="wait">
                        {activeCategory === 'home' ? (
                            <motion.div
                                key="home-view"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="space-y-16"
                            >
                                {/* Weight Loss Section */}
                                <div>
                                    <h3
                                        onClick={() => { setActiveCategory('weight-loss'); setActiveTab('workout'); }}
                                        className="text-2xl font-black uppercase tracking-wider text-green-500 mb-6 flex items-center cursor-pointer hover:text-white transition-colors"
                                    >
                                        <TrendingUp className="w-6 h-6 mr-3 text-green-500 rotate-180" /> WEIGHT LOSS
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                        {fullContent['weight-loss'].workouts.slice(0, 4).map((workout, idx) => (
                                            <WorkoutCard key={`wl-${idx}`} {...workout} />
                                        ))}
                                    </div>
                                </div>

                                {/* Weight Gain Section */}
                                <div>
                                    <h3
                                        onClick={() => { setActiveCategory('weight-gain'); setActiveTab('workout'); }}
                                        className="text-2xl font-black uppercase tracking-wider text-blue-500 mb-6 flex items-center cursor-pointer hover:text-white transition-colors"
                                    >
                                        <TrendingUp className="w-6 h-6 mr-3 text-blue-500" /> WEIGHT GAIN
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                        {fullContent['weight-gain'].workouts.slice(0, 4).map((workout, idx) => (
                                            <WorkoutCard key={`wg-${idx}`} {...workout} />
                                        ))}
                                    </div>
                                </div>

                                {/* Diet Section (Mixed) */}
                                <div>
                                    <h3
                                        onClick={() => { setActiveCategory('weight-loss'); setActiveTab('diet'); }}
                                        className="text-2xl font-black uppercase tracking-wider text-yellow-500 mb-6 flex items-center cursor-pointer hover:text-white transition-colors"
                                    >
                                        <Utensils className="w-6 h-6 mr-3 text-yellow-500" /> DIET PLANS
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                        {[...fullContent['weight-loss'].diet.slice(0, 2), ...fullContent['weight-gain'].diet.slice(0, 2)].map((diet, idx) => (
                                            <DietCard
                                                key={`diet-${idx}`}
                                                {...diet}
                                                onAdd={(cals) => handleAddToTracker(diet.title, cals)}
                                            />
                                        ))}
                                    </div>
                                </div>

                                {/* Payback Calculator */}
                                <PaybackCalculator />
                            </motion.div>
                        ) : !isUnlocked ? (
                            <motion.div
                                key="locked-preview"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="relative"
                            >
                                <div className="mb-6 flex items-center justify-between">
                                    <p className="text-gray-400 font-medium">Free Preview: 4 Workouts & 1 Meal</p>
                                    <div className="flex items-center text-primary text-sm font-bold uppercase tracking-wider">
                                        <Lock className="w-4 h-4 mr-2" /> Premium Content Locked
                                    </div>
                                </div>

                                {/* Preview Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-8 opacity-75 grayscale-[0.3] hover:grayscale-0 transition-all duration-500">
                                    {previewWorkouts.map((workout) => (
                                        <WorkoutCard key={`preview-${workout.title}`} {...workout} />
                                    ))}
                                    {previewDiet.map((diet) => (
                                        <DietCard key={`preview-${diet.title}`} {...diet} />
                                    ))}
                                </div>

                                {/* CTA Overlay */}
                                <div className="flex flex-col items-center justify-center p-12 bg-gradient-to-t from-background via-background/90 to-transparent absolute bottom-[-100px] left-0 right-0 h-[400px] z-10">
                                    <h3 className="text-3xl font-black uppercase text-white mb-2 drop-shadow-xl">Unlock Full Access</h3>
                                    <p className="text-gray-300 text-center max-w-md mb-8 drop-shadow-md">
                                        Get access to all 40+ workouts and diet plans for this category.
                                    </p>
                                    <Button onClick={() => setShowConfirmModal(true)} variant="primary" className="px-12 py-4 text-xl shadow-2xl shadow-primary/40 animate-pulse">
                                        UNLOCK NOW • $29.99
                                    </Button>
                                </div>

                            </motion.div>
                        ) : (
                            <motion.div
                                key="unlocked"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                            >
                                {displayItems.map((item, index) => (
                                    <motion.div
                                        key={`${activeCategory}-${activeTab}-${index}`}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                    >
                                        {activeTab === 'workout' ? (
                                            <WorkoutCard {...(item as any)} />
                                        ) : (
                                            <DietCard
                                                {...(item as any)}
                                                onAdd={(cals) => handleAddToTracker(item.title, cals)}
                                            />
                                        )}
                                    </motion.div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </section>
            </main>

            {/* Confirmation Modal */}
            <AnimatePresence>
                {showConfirmModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-secondary p-8 rounded-2xl border border-primary/50 max-w-md w-full shadow-2xl shadow-primary/20"
                        >
                            <h3 className="text-2xl font-black text-white mb-4">CONFIRM PURCHASE?</h3>
                            <p className="text-gray-300 mb-8">
                                You are about to unlock the <span className="text-primary font-bold">{activeCategory.replace('-', ' ').toUpperCase()}</span> plan.
                            </p>
                            <div className="flex gap-4">
                                <Button onClick={handlePurchase} className="flex-1">
                                    CONFIRM
                                </Button>
                                <button
                                    onClick={() => setShowConfirmModal(false)}
                                    className="flex-1 px-8 py-3 rounded-full font-bold text-lg uppercase tracking-wider transition-colors border-2 border-gray-700 text-gray-400 hover:text-white hover:border-white"
                                >
                                    CANCEL
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
