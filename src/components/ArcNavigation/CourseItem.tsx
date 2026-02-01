'use client';

import { motion } from 'framer-motion';
import { Course } from '@/data/courses';
import styles from './arc.module.css';

interface CourseItemProps {
    course: Course;
    index: number;
    activeIndex: number;
    totalCourses: number;
    onClick: () => void;
}

export default function CourseItem({
    course,
    index,
    activeIndex,
    totalCourses,
    onClick,
}: CourseItemProps) {
    const isActive = index === activeIndex;
    const distance = index - activeIndex;
    const absDistance = Math.abs(distance);

    // Only show items within 2 positions of active
    const maxVisibleDistance = 2;
    const isVisible = absDistance <= maxVisibleDistance;

    // Arc configuration - items positioned along a large circle
    // The circle center is off-screen to the left
    const arcRadius = 380; // Radius of the arc
    const baseAngle = 0; // 0° = rightmost point of circle (active item position)
    const angleSpread = 20; // Degrees between each item

    // Calculate angle for this item
    // Negative distance (prev items) go UP, positive distance (next items) go DOWN
    const itemAngle = baseAngle + (distance * angleSpread);
    const angleRad = (itemAngle * Math.PI) / 180;

    // Position on the arc
    // cos(0) = 1 so active item is at x = radius (rightmost)
    // sin(angle) determines vertical position
    const x = arcRadius * Math.cos(angleRad);
    const y = arcRadius * Math.sin(angleRad);

    // Scale and opacity based on distance from active
    const scale = isActive ? 1 : Math.max(0.7, 1 - absDistance * 0.1);
    // Hide items beyond max visible distance with fade
    const opacity = isVisible
        ? (isActive ? 1 : Math.max(0.5, 1 - absDistance * 0.2))
        : 0;

    return (
        <motion.button
            className={`${styles.courseItem} ${isActive ? styles.active : ''}`}
            onClick={onClick}
            animate={{
                x,
                y,
                scale,
                opacity,
            }}
            transition={{
                type: 'spring',
                stiffness: 280,
                damping: 28,
            }}
            style={{
                '--course-color': course.color,
                '--course-rgb': course.colorRGB,
            } as React.CSSProperties}
            whileHover={{ scale: isActive ? 1.05 : scale * 1.1 }}
            whileTap={{ scale: isActive ? 0.98 : scale * 0.95 }}
        >
            <span className={styles.name}>{course.shortName}</span>
            {isActive && (
                <motion.div
                    className={styles.activeIndicator}
                    layoutId="activeIndicator"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
            )}
            {isActive && (
                <motion.div
                    className={styles.glow}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                />
            )}
        </motion.button>
    );
}
