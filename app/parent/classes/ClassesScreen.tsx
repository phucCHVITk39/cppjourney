import { RowItem, Section } from "../../shared/components/ui";
import { EmptyState } from "../../shared/components/ui";
import { tagsForProblem } from "../../shared/data";
import { useDatabase } from "../../shared/store/databaseStore";
import { formatDateTime } from "../../shared/utils/format";

export function ParentClassesScreen() {
  const { data } = useDatabase();

  return (
    <>
      <Section title="Classes and lessons">
        {data.lessons.length === 0 ? <EmptyState title="No lessons" body="Bảng lessons chưa có dữ liệu." /> : null}
        {data.lessons.map((lesson) => (
          <RowItem
            key={lesson.lesson_id}
            icon="calendar-outline"
            title={lesson.lesson_name}
            subtitle={`${formatDateTime(lesson.start_time)} - ${formatDateTime(lesson.end_time)}`}
            meta="lessons"
            tone="blue"
          />
        ))}
      </Section>
      <Section title="Lesson problems">
        {data.problems.length === 0 ? <EmptyState title="No problems" body="Bảng problems chưa có dữ liệu." /> : null}
        {data.problems.map((problem) => (
          <RowItem
            key={problem.problem_id}
            icon="terminal-outline"
            title={problem.full_name}
            subtitle={tagsForProblem(data, problem).map((tag) => tag.tag_name).join(", ") || `dmoj_id: ${problem.dmoj_id}`}
            meta="problems"
            tone="green"
          />
        ))}
      </Section>
      <Section title="Child submissions">
        {data.user_submission.length === 0 ? <EmptyState title="No submissions" body="Bảng user_submission chưa có dữ liệu." /> : null}
        {data.user_submission.map((submission) => (
          <RowItem
            key={submission.id}
            icon="checkmark-done-outline"
            title={`Submission #${submission.id}`}
            subtitle={`${submission.point} points - ${formatDateTime(submission.created_at)}`}
            meta={submission.status}
            tone={submission.status === "Accepted" ? "green" : "red"}
          />
        ))}
      </Section>
    </>
  );
}
