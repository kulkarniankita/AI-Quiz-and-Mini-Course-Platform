import { connection } from 'next/server';
import { getLessonsWithStatus } from '../../lessons';
import MarkAsComplete from './mark-as-complete';

const COURSE_ID = 'modern-full-stack-nextjs-course';
const STUDENT_ID = '2';

export default async function BadLessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  await connection();
  const { lessonId } = await params;
  const lessons = await getLessonsWithStatus(STUDENT_ID, COURSE_ID);
  const currentLesson = lessons.find((l) => l.id === lessonId) ?? lessons[0];
  const currentIndex = lessons.findIndex((l) => l.id === lessonId);
  const nextLesson = lessons[currentIndex + 1];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Optimistic UI  Bad Version</h1>
        <p className="text-muted-foreground mt-1">
          Click &quot;Mark as Complete&quot;  the page freezes while navigating
          to the next lesson.
        </p>
      </div>

      <div className="grid grid-cols-[280px_1fr] gap-6">
        <MarkAsComplete
          lessons={lessons}
          currentLessonId={currentLesson.id}
          courseId={COURSE_ID}
          nextLessonId={nextLesson?.id}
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
              This is the content for {currentLesson.title}. On slow networks,
              navigating to the next lesson will freeze this entire page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
