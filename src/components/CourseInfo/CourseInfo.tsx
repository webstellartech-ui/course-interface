'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { courses } from '@/data/courses';
import styles from './info.module.css';

interface CourseInfoProps {
    activeIndex: number;
}

export default function CourseInfo({ activeIndex }: CourseInfoProps) {
    const course = courses[activeIndex];
    const [isIntro, setIsIntro] = useState(true);

    useEffect(() => {
        // After intro sequence completes, disable intro delays
        const timer = setTimeout(() => {
            setIsIntro(false);
        }, 4500);
        return () => clearTimeout(timer);
    }, []);

    // Get delays based on intro or course switching
    const getDelay = (introDelay: number, switchDelay: number) =>
        isIntro ? introDelay : switchDelay;

    // Letter animation variants - faster for switching
    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: isIntro ? 0.02 : 0.015,
                delayChildren: getDelay(3.6, 0),
            },
        },
        exit: {
            transition: {
                staggerChildren: 0.008,
                staggerDirection: -1,
                duration: 0.2,
            },
        },
    };

    const letterVariants = {
        hidden: {
            opacity: 0,
            y: 20,
            filter: 'blur(4px)',
        },
        visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: {
                type: 'spring' as const,
                stiffness: 300,
                damping: 25,
            },
        },
        exit: {
            opacity: 0,
            y: -15,
            filter: 'blur(2px)',
            transition: {
                duration: 0.15,
            },
        },
    };

    // Animate by word instead of letter to prevent awkward line breaks
    const splitText = (text: string) => {
        return text.split(' ').map((word, index) => (
            <motion.span
                key={`${word}-${index}`}
                variants={letterVariants}
                className={styles.word}
            >
                {word}
            </motion.span>
        ));
    };

    return (
        <div className={styles.container}>
            <AnimatePresence mode="wait">
                <motion.div
                    key={course.id}
                    className={styles.content}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={containerVariants}
                    style={{
                        '--course-color': course.color,
                        '--course-rgb': course.colorRGB,
                        '--contrast-color': course.contrastColor,
                        '--contrast-rgb': course.contrastRGB,
                    } as React.CSSProperties}
                >


                    {/* Course title */}
                    <h1 className={styles.title}>
                        {splitText(course.name)}
                    </h1>

                    {/* Course description - clip reveal from bottom */}
                    <motion.p
                        className={styles.description}
                        initial={{ opacity: 0, y: 40, clipPath: 'inset(100% 0 0 0)' }}
                        animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{
                            delay: getDelay(4.0, 0.08),
                            duration: isIntro ? 0.7 : 0.4,
                            ease: [0.33, 1, 0.68, 1]
                        }}
                    >
                        {course.description}
                    </motion.p>

                    {/* CTA Button - slide in/out */}
                    <motion.button
                        className={styles.cta}
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{
                            delay: getDelay(4.3, 0.1),
                            duration: isIntro ? 0.5 : 0.3,
                            ease: [0.25, 1, 0.5, 1]
                        }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        style={{
                            '--course-color': course.color,
                            '--course-rgb': course.colorRGB,
                        } as React.CSSProperties}
                    >
                        <span>Explore Course</span>
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className={styles.ctaIcon}
                        >
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </motion.button>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
