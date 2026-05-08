import { Suspense } from 'react';
import { getLessonsWithStatus } from '../lessons';
import MarkAsComplete from './mark-as-complete';
import { Loader2Icon } from 'lucide-react';

const COURSE_ID = 'modern-full-stack-nextjs-course';
const STUDENT_ID = '1';

async function LessonContent({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params;
  const lessons = await getLessonsWithStatus(STUDENT_ID, COURSE_ID);
  const currentLesson = lessons.find((l) => l.id === lessonId) ?? lessons[0];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Optimistic UI  Good Version</h1>
        <p className="text-muted-foreground mt-1">
          Click &quot;Mark as Complete&quot;  the UI updates instantly and you
          can keep interacting while the next page loads.
        </p>
      </div>

      <div className="grid grid-cols-[280px_1fr] gap-6">
        <MarkAsComplete
          lessons={lessons}
          currentLessonId={currentLesson.id}
          courseId={COURSE_ID}
          studentId={STUDENT_ID}
        />

        <div className="space-y-4">
          <div className="rounded-lg border bg-card p-6">
            <div className="aspect-video bg-muted rounded-md flex items-center justify-center mb-4">
              <span className="text-muted-foreground text-sm">
                Video Player  {currentLesson.title}
              </span>
            </div>
            <h2 className="text-xl font-semibold">{currentLesson.title}</h2>
            <p className="text-muted-foreground mt-2">
              This is the content for {currentLesson.title}. With
              useTransition, the current page stays fully interactive while the
              next lesson loads in the background.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function LessonFallback() {
  return (
    <div className="max-w-4xl mx-auto flex items-center justify-center min-h-[400px]">
      <div className="flex flex-col items-center gap-3">
        <Loader2Icon className="h-8 w-8 animate-spin text-muted-foreground" />
        <p className="text-sm text-muted-foreground">Loading lesson...</p>
      </div>
    </div>
  );
}

export default function GoodLessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  return (
    <Suspense fallback={<LessonFallback />}>
      <LessonContent params={params} />
    </Suspense>
  );
}
