'use client';

import { handleMarkAsComplete } from '@/actions/student-actions';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import confetti from 'canvas-confetti';
import { CheckCircle2, Circle, Loader2Icon, PlayCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useOptimistic, useTransition } from 'react';
import { toast } from 'sonner';

type Lesson = {
  id: string;
  title: string;
  completed: boolean;
};

export default function MarkAsComplete({
  lessons: initialLessons,
  currentLessonId,
  courseId,
  studentId,
}: {
  lessons: Lesson[];
  currentLessonId: string;
  courseId: string;
  studentId: string;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // Optimistic state  checkmark appears instantly
  const [optimisticLessons, addOptimisticLesson] = useOptimistic(
    initialLessons,
    (state: Lesson[], updatedLessonId: string) =>
      state.map((l) =>
        l.id === updatedLessonId ? { ...l, completed: true } : l
      )
  );

  const handleMarkComplete = async () => {
    // Optimistic checkmark appears instantly
    startTransition(() => {
      addOptimisticLesson(currentLessonId);
    });

    const result = await handleMarkAsComplete({
      lessonId: currentLessonId,
      courseId,
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      studentId,
    });

    confetti({ particleCount: 100, spread: 60, origin: { y: 0.6 } });
    toast.success('Lesson marked as complete');


  };

  const currentLesson = optimisticLessons.find(
    (l) => l.id === currentLessonId
  );

  return (
    <div className="space-y-1">
      <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">
        Course Lessons
      </h3>
      {optimisticLessons.map((lesson) => (
        <button
          key={lesson.id}
          onClick={() => router.push(`/optimistic-ui/${lesson.id}`)}
          className={cn(
            'w-full flex items-center gap-2 rounded-md px-3 py-2 text-sm text-left transition-colors',
            currentLessonId === lesson.id
              ? 'bg-accent text-accent-foreground font-medium'
              : 'hover:bg-accent/50'
          )}
        >
          {lesson.completed ? (
            <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
          ) : currentLessonId === lesson.id ? (
            <PlayCircle className="h-4 w-4 text-blue-500 shrink-0" />
          ) : (
            <Circle className="h-4 w-4 text-muted-foreground shrink-0" />
          )}
          <span className="truncate">{lesson.title}</span>
        </button>
      ))}

      <div className="pt-4">
        <Button
          onClick={handleMarkComplete}
          disabled={currentLesson?.completed}
          size="lg"
        >
          <span className="relative z-10 flex items-center gap-2">
            {currentLesson?.completed ? 'Completed' : 'Mark as Complete'}
            {isPending && <Loader2Icon className="h-5 w-5 animate-spin" />}
          </span>
        </Button>
      </div>
    </div>
  );
}
