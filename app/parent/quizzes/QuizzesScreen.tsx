import { EmptyState, RowItem, Section } from "../../shared/components/ui";
import { useDatabase } from "../../shared/store/databaseStore";

export function ParentQuizzesScreen() {
  const { data } = useDatabase();

  return (
    <>
      <Section title="Quizzes">
        <EmptyState title="No quizzes table" body="Schema trong database hiện không có bảng quizzes. Màn hình này chỉ hiển thị bài trong lesson_problem." />
      </Section>
      <Section title="Lesson problems" action="lesson_problem">
        {data.lesson_problem.length === 0 ? <EmptyState title="No lesson_problem rows" body="Bảng lesson_problem chưa có dữ liệu." /> : null}
        {data.lesson_problem.map((item) => {
          const lesson = data.lessons.find((row) => row.lesson_id === item.lesson_id);
          const problem = data.problems.find((row) => row.problem_id === item.problem_id);
          return (
            <RowItem
              key={item.id}
              icon="terminal-outline"
              title={problem?.full_name ?? item.problem_id}
              subtitle={`lesson: ${lesson?.lesson_name ?? item.lesson_id}`}
              meta="practice"
              tone="blue"
            />
          );
        })}
      </Section>
    </>
  );
}
