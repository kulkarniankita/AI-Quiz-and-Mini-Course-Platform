"use server";

import { supabase } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

export const handleMarkAsComplete = async ({
  lessonId,
  courseId,
  timeZone,
  studentId,
}: {
  lessonId: string;
  courseId: string;
  timeZone: string;
  studentId: string;
}) => {
  const { error } = await supabase.from("lesson_completions").upsert(
    {
      student_id: studentId,
      course_id: courseId,
      lesson_id: lessonId,
      time_zone: timeZone,
    },
    { onConflict: "student_id,course_id,lesson_id" }
  );

  if (error) {
    console.error("Failed to mark lesson as complete:", error);
    return { success: false, message: error.message };
  }

  revalidatePath("/optimistic-ui");
  return { success: true, message: "Lesson marked as complete" };
};
