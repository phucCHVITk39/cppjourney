import { EmptyState, RowItem, Section } from "../../shared/components/ui";
import { useDatabase } from "../../shared/store/databaseStore";
import { useSettings } from "../../shared/store/settingsStore";

export function AdminQuizzesScreen() {
  const { data } = useDatabase();
  const { t } = useSettings();

  return (
    <>
      <Section title={t("quizzes")}>
        <EmptyState title={t("no_quizzes_table")} body={t("no_quizzes_table_body")} />
      </Section>
      <Section title={t("problem_picker")} action={"lesson_problem"}>
        {data.lesson_problem.length === 0 ? <EmptyState title={t("no_lesson_problem_rows")} body={t("no_lesson_problem_rows")} /> : null}
        {data.lesson_problem.map((item) => {
          const lesson = data.lessons.find((row) => row.lesson_id === item.lesson_id);
          const problem = data.problems.find((row) => row.problem_id === item.problem_id);
          return (
            <RowItem
              key={item.id}
              icon="help-circle-outline"
              title={problem?.full_name ?? item.problem_id}
              subtitle={`lesson: ${lesson?.lesson_name ?? item.lesson_id}`}
              meta="lesson_problem"
              tone="blue"
            />
          );
        })}
      </Section>
    </>
  );
}
