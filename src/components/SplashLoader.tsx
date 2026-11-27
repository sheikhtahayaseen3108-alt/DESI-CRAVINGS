import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Flame } from 'lucide-react';
import { restaurantConfig } from '../config/restaurant';

export const SplashLoader: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 650);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-charcoal-950 px-6"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center"
          >
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/30 bg-gold-400/10 text-gold-400">
              <Flame className="h-7 w-7" />
            </div>
            <p className="font-display text-4xl font-extrabold tracking-tight text-gold-400 sm:text-5xl">
              {restaurantConfig.brandName}
            </p>
            <p className="mt-1.5 text-sm font-medium tracking-wide text-stone-300">
              {restaurantConfig.tagline}
            </p>
            <div className="mt-5 h-0.5 w-32 overflow-hidden rounded-full bg-charcoal-800">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full bg-gradient-to-r from-crimson-500 via-gold-400 to-crimson-500"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
