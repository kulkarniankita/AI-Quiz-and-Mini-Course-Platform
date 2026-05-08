import { supabase } from "@/lib/supabase";

export const lessons = [
  { id: "lesson-1", title: "What is Next.js?" },
  { id: "lesson-2", title: "Server Components" },
  { id: "lesson-3", title: "Data Fetching" },
  { id: "lesson-4", title: "Server Actions" },
  { id: "lesson-5", title: "Optimistic UI" },
];

export async function getLessonsWithStatus(
  studentId: string,
  courseId: string
) {
  const { data: completions } = await supabase
    .from("lesson_completions")
    .select("lesson_id")
    .eq("student_id", studentId)
    .eq("course_id", courseId);

  const completedIds = new Set(completions?.map((c) => c.lesson_id) ?? []);

  return lessons.map((lesson) => ({
    ...lesson,
    completed: completedIds.has(lesson.id),
  }));
}
