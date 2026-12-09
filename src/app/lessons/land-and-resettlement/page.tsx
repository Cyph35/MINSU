import type { Metadata } from 'next';
import { LessonDeck } from '@/components/LessonDeck';
import { LAND_LESSON } from '@/data/lessons/land';

export const metadata: Metadata = { title: LAND_LESSON.title, description: 'A slide-style lesson on land laws and settlement in Mindanao, for classroom presenting.' };

export default function LandLessonPage() {
  return <LessonDeck slides={LAND_LESSON.slides} />;
}
