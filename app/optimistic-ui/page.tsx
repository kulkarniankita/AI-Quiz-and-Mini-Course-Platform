import { redirect } from 'next/navigation';
import { getLessonsWithStatus } from './lessons';

export default async function OptimisticUIPage() {
  const lessons = await getLessonsWithStatus('1', 'modern-full-stack-nextjs-course');
  const firstUncompleted = lessons.find((l) => !l.completed) ?? lessons[0];
  redirect(`/optimistic-ui/${firstUncompleted.id}`);
}
