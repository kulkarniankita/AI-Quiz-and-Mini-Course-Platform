'use client';

import { handleMarkAsComplete } from '@/actions/student-actions';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import confetti from 'canvas-confetti';
import { CheckCircle2, Circle, Loader2Icon, PlayCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

type Lesson = {
  id: string;
  title: string;
  completed: boolean;
};

export default function MarkAsComplete({
  lessons,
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
  const [isLoading, setIsLoading] = useState(false);

  const handleMarkComplete = async () => {
    try {
      //add delay
      await new Promise((resolve) => setTimeout(resolve, 5000));
      setIsLoading(true);
      const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

      const result = await handleMarkAsComplete({
        lessonId: currentLessonId,
        courseId,
        timeZone,
        studentId,
      });

      if (result?.success) {
        confetti({ particleCount: 100, spread: 60, origin: { y: 0.6 } });
        toast.success('Lesson marked as complete');
      }
    } catch (e) {
      console.error('Error completing lesson:', e);
      toast.error('Failed to mark as complete');
    } finally {
      setIsLoading(false);
    }
  };

  const currentLesson = lessons.find((l) => l.id === currentLessonId);

  return (
    <div className="relative space-y-1" aria-busy={isLoading}>
      {isLoading && (
        <div className="absolute inset-0 z-20 cursor-wait rounded-lg bg-background/70 backdrop-blur-[1px] flex items-center justify-center">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2Icon className="h-4 w-4 animate-spin" />
            <span>Saving progress...</span>
          </div>
        </div>
      )}
      <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">
        Course Lessons
      </h3>
      {lessons.map((lesson) => (
        <button
          key={lesson.id}
          onClick={() => router.push(`/optimistic-ui/bad/${lesson.id}`)}
          disabled={isLoading}
          className={cn(
            'w-full flex items-center gap-2 rounded-md px-3 py-2 text-sm text-left transition-colors',
            currentLessonId === lesson.id
              ? 'bg-accent text-accent-foreground font-medium'
              : 'hover:bg-accent/50',
            isLoading && 'opacity-60'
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
          disabled={isLoading || currentLesson?.completed}
          className={cn(
            'w-full relative overflow-hidden transition-all duration-300 ease-out',
            'bg-gradient-to-r from-blue-600 to-indigo-600',
            'hover:from-blue-700 hover:to-indigo-700',
            'hover:scale-[1.02] hover:shadow-lg',
            'active:scale-[0.98]',
            'border-0 text-white font-semibold tracking-wide',
            'disabled:from-gray-400 disabled:to-gray-500',
            'disabled:hover:scale-100 disabled:shadow-none',
            'rounded-lg px-6 py-3 text-base shadow-md',
            currentLesson?.completed &&
            'from-green-600 to-green-700 hover:from-green-700 hover:to-green-800'
          )}
          size="lg"
        >
          <span className="relative z-10 flex items-center gap-2">
            {currentLesson?.completed ? 'Completed' : 'Mark as Complete'}
            {isLoading && <Loader2Icon className="h-5 w-5 animate-spin" />}
          </span>
        </Button>
      </div>
    </div>
  );
}
