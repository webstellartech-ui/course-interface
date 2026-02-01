'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { courses } from '@/data/courses';
import styles from './horizontal-menu.module.css';

interface HorizontalMenuProps {
    activeIndex: number;
    onIndexChange: (index: number) => void;
}

export default function HorizontalMenu({ activeIndex, onIndexChange }: HorizontalMenuProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    // Scroll active item into view
    useEffect(() => {
        if (scrollRef.current) {
            const activeType = scrollRef.current.children[activeIndex] as HTMLElement;
            if (activeType) {
                activeType.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest',
                    inline: 'center'
                });
            }
        }
    }, [activeIndex]);

    return (
        <div className={styles.container}>
            <div className={styles.scrollWrapper} ref={scrollRef}>
                {courses.map((course, index) => {
                    const isActive = index === activeIndex;
                    return (
                        <button
                            key={course.id}
                            className={`${styles.item} ${isActive ? styles.active : ''}`}
                            onClick={() => onIndexChange(index)}
                        >
                            <span className={styles.number}>0{index + 1}</span>
                            <span className={styles.name}>{course.name}</span>
                            {isActive && (
                                <motion.div
                                    layoutId="activeTab"
                                    className={styles.activeIndicator}
                                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                />
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
