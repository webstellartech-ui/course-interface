'use client';

import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { courses } from '@/data/courses';
import styles from './mobile-controls.module.css';

interface MobileControlsProps {
    activeIndex: number;
    onIndexChange: (index: number) => void;
}

export default function MobileControls({ activeIndex, onIndexChange }: MobileControlsProps) {
    const handlePrev = () => {
        if (activeIndex > 0) onIndexChange(activeIndex - 1);
    };

    const handleNext = () => {
        if (activeIndex < courses.length - 1) onIndexChange(activeIndex + 1);
    };

    return (
        <div className={styles.container}>
            <button
                className={`${styles.btn} ${activeIndex === 0 ? styles.disabled : ''}`}
                onClick={handlePrev}
                disabled={activeIndex === 0}
            >
                <ChevronLeft size={24} />
            </button>

            <div className={styles.indicator}>
                {courses.map((_, idx) => (
                    <motion.div
                        key={idx}
                        className={styles.dot}
                        animate={{
                            backgroundColor: idx === activeIndex ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0.3)',
                            scale: idx === activeIndex ? 1.2 : 1
                        }}
                    />
                ))}
            </div>

            <button
                className={`${styles.btn} ${activeIndex === courses.length - 1 ? styles.disabled : ''}`}
                onClick={handleNext}
                disabled={activeIndex === courses.length - 1}
            >
                <ChevronRight size={24} />
            </button>
        </div>
    );
}
