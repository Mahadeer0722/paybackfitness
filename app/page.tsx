'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground overflow-hidden relative">
      {/* Background Gradients/Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary rounded-full blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary rounded-full blur-[150px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center z-10"
      >
        <h2 className="text-xl md:text-2xl font-bold tracking-[0.2em] mb-4 text-gray-400">
          WELCOME TO
        </h2>
        <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight">
          <span className="text-primary block">PAYBACK</span>
          <span className="text-white block">FITNESS</span>
        </h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Button href="/signin" variant="primary">
            Explore Us
          </Button>
        </motion.div>
      </motion.div>
    </main>
  );
}
