'use client';

import { useState } from 'react';
import BackgroundLayer from '@/components/BackgroundLayer/BackgroundLayer';
import ArcNavigation from '@/components/ArcNavigation/ArcNavigation';
import CourseInfo from '@/components/CourseInfo/CourseInfo';
import HorizontalMenu from '@/components/HorizontalMenu/HorizontalMenu';
import MobileControls from '@/components/MobileControls/MobileControls';
import styles from './page.module.css';

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0); // Start with AI course

  return (
    <main className={styles.main}>
      {/* Animated background */}
      <BackgroundLayer activeIndex={activeIndex} />

      {/* Arc navigation on left (Desktop only) */}
      <ArcNavigation
        activeIndex={activeIndex}
        onIndexChange={setActiveIndex}
      />

      {/* Horizontal Menu (Tablet/Mobile only) */}
      <HorizontalMenu
        activeIndex={activeIndex}
        onIndexChange={setActiveIndex}
      />

      {/* Carousel controls (Mobile/Tablet only) */}
      <MobileControls
        activeIndex={activeIndex}
        onIndexChange={setActiveIndex}
      />

      {/* Course info on right */}
      <CourseInfo activeIndex={activeIndex} />
    </main>
  );
}
