'use client';

import { useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { courses } from '@/data/courses';
import CourseItem from './CourseItem';
import styles from './arc.module.css';

interface ArcNavigationProps {
    activeIndex: number;
    onIndexChange: (index: number) => void;
}

export default function ArcNavigation({ activeIndex, onIndexChange }: ArcNavigationProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const lastScrollTime = useRef(0);
    const scrollCooldown = 300;

    const handleScroll = useCallback((direction: 'up' | 'down') => {
        const now = Date.now();
        if (now - lastScrollTime.current < scrollCooldown) return;
        lastScrollTime.current = now;

        if (direction === 'up' && activeIndex > 0) {
            onIndexChange(activeIndex - 1);
        } else if (direction === 'down' && activeIndex < courses.length - 1) {
            onIndexChange(activeIndex + 1);
        }
    }, [activeIndex, onIndexChange]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handleWheel = (e: WheelEvent) => {
            e.preventDefault();
            if (Math.abs(e.deltaY) > 10) {
                handleScroll(e.deltaY > 0 ? 'down' : 'up');
            }
        };

        let touchStartY = 0;
        const handleTouchStart = (e: TouchEvent) => {
            touchStartY = e.touches[0].clientY;
        };

        const handleTouchMove = (e: TouchEvent) => {
            e.preventDefault();
            const touchY = e.touches[0].clientY;
            const deltaY = touchStartY - touchY;

            if (Math.abs(deltaY) > 30) {
                handleScroll(deltaY > 0 ? 'down' : 'up');
                touchStartY = touchY;
            }
        };

        container.addEventListener('wheel', handleWheel, { passive: false });
        container.addEventListener('touchstart', handleTouchStart, { passive: true });
        container.addEventListener('touchmove', handleTouchMove, { passive: false });

        return () => {
            container.removeEventListener('wheel', handleWheel);
            container.removeEventListener('touchstart', handleTouchStart);
            container.removeEventListener('touchmove', handleTouchMove);
        };
    }, [handleScroll]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                e.preventDefault();
                handleScroll('up');
            } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                e.preventDefault();
                handleScroll('down');
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleScroll]);

    // Arc parameters matching CourseItem
    const arcRadius = 450;
    const activeCourse = courses[activeIndex];

    return (
        <div ref={containerRef} className={styles.container}>
            {/* SVG Arc path - large circle, center is off-screen left */}
            <svg
                className={styles.arcSvg}
                viewBox="0 0 900 900"
                preserveAspectRatio="xMidYMid meet"
                style={{
                    '--arc-color': activeCourse.color,
                    '--arc-rgb': activeCourse.colorRGB,
                } as React.CSSProperties}
            >
                <defs>
                    {/* Glow filter for the arc */}
                    <filter id="arcGlow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="8" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                    {/* Gradient with course color */}
                    <linearGradient id="arcGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor={`rgba(${activeCourse.colorRGB}, 0.1)`} />
                        <stop offset="30%" stopColor={`rgba(${activeCourse.colorRGB}, 0.5)`} />
                        <stop offset="50%" stopColor={activeCourse.color} />
                        <stop offset="70%" stopColor={`rgba(${activeCourse.colorRGB}, 0.5)`} />
                        <stop offset="100%" stopColor={`rgba(${activeCourse.colorRGB}, 0.1)`} />
                    </linearGradient>
                </defs>

                {/* Main arc with gradient - draws after background */}
                <motion.circle
                    cx="450"
                    cy="450"
                    r={arcRadius}
                    fill="none"
                    stroke="url(#arcGradient)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                        pathLength: { duration: 1.8, ease: [0.65, 0, 0.35, 1], delay: 1.2 },
                        opacity: { duration: 0.3, delay: 1.2 }
                    }}
                />

                {/* Inner bright line */}
                <motion.circle
                    cx="450"
                    cy="450"
                    r={arcRadius}
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.4)"
                    strokeWidth="1"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1, opacity: 0.8 }}
                    transition={{
                        pathLength: { duration: 1.5, ease: [0.65, 0, 0.35, 1], delay: 1.5 },
                        opacity: { duration: 0.5, delay: 2 }
                    }}
                />
            </svg>

            {/* Course items - slide in from arc with stagger */}
            <motion.div
                className={styles.itemsContainer}
                initial={{ opacity: 0, scale: 0.8, x: -50 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{
                    duration: 0.8,
                    delay: 2.5,
                    ease: [0.34, 1.56, 0.64, 1] // Spring-like bounce
                }}
            >
                {courses.map((course, index) => (
                    <CourseItem
                        key={course.id}
                        course={course}
                        index={index}
                        activeIndex={activeIndex}
                        totalCourses={courses.length}
                        onClick={() => onIndexChange(index)}
                    />
                ))}
            </motion.div>

            {/* Scroll indicators - scale up from center with spring */}
            <motion.div
                className={styles.scrollIndicators}
                initial={{ opacity: 0, scale: 0, rotate: -45 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{
                    duration: 0.6,
                    delay: 3.2,
                    type: 'spring',
                    stiffness: 200,
                    damping: 15
                }}
            >
                <motion.button
                    className={`${styles.scrollBtn} ${activeIndex === 0 ? styles.disabled : ''}`}
                    onClick={() => handleScroll('up')}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    disabled={activeIndex === 0}
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 15l-6-6-6 6" />
                    </svg>
                </motion.button>
                <motion.button
                    className={`${styles.scrollBtn} ${activeIndex === courses.length - 1 ? styles.disabled : ''}`}
                    onClick={() => handleScroll('down')}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    disabled={activeIndex === courses.length - 1}
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M6 9l6 6 6-6" />
                    </svg>
                </motion.button>
            </motion.div>
        </div>
    );
}
