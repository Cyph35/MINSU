import type { Metadata } from 'next';
import { LessonDeck } from '@/components/LessonDeck';
import { LUMAD_LESSON } from '@/data/lessons/lumad';

export const metadata: Metadata = { title: LUMAD_LESSON.title, description: 'A slide-style lesson on the Lumad of Mindanao, for classroom presenting.' };

export default function LumadLessonPage() {
  return <LessonDeck slides={LUMAD_LESSON.slides} />;
}
