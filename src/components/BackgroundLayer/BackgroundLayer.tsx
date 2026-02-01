'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { courses, Course } from '@/data/courses';
import styles from './background.module.css';

interface BackgroundLayerProps {
    activeIndex: number;
}

export default function BackgroundLayer({ activeIndex }: BackgroundLayerProps) {
    const activeCourse = courses[activeIndex];

    return (
        <div className={styles.container}>
            <AnimatePresence mode="popLayout">
                <motion.div
                    key={activeCourse.id}
                    className={styles.imageWrapper}
                    initial={{
                        opacity: 0,
                        scale: 1.3,
                        filter: 'blur(30px)'
                    }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                        filter: 'blur(0px)',
                    }}
                    exit={{
                        opacity: 0,
                        scale: 1.15,
                        filter: 'blur(15px)',
                    }}
                    transition={{
                        duration: 0.8,
                        ease: [0.4, 0, 0.2, 1],
                    }}
                >
                    <div
                        className={styles.image}
                        style={{
                            backgroundImage: `url(${activeCourse.backgroundImage})`,
                        }}
                    />
                    {/* Color overlay for depth */}
                    <div
                        className={styles.colorOverlay}
                        style={{
                            background: `linear-gradient(135deg, 
                rgba(${activeCourse.colorRGB}, 0.1) 0%, 
                transparent 50%,
                rgba(${activeCourse.colorRGB}, 0.05) 100%
              )`,
                        }}
                    />
                </motion.div>
            </AnimatePresence>

            {/* Gradient vignette */}
            <div className={styles.vignette} />

            {/* Left fade for arc section */}
            <div className={styles.leftFade} />
        </div>
    );
}
