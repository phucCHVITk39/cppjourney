import { Text } from "react-native";
import { EmptyState, MetricGrid, Panel, ProgressBar, RowItem, Section, colors } from "../../shared/components/ui";
import { getParentMetrics, problemForSubmission, submissionsNeedingReview } from "../../shared/data";
import { useDatabase } from "../../shared/store/databaseStore";
import { formatDateTime } from "../../shared/utils/format";

export function ParentDashboardScreen() {
  const { data } = useDatabase();
  const child = data.students[0];
  const childSubmissions = child ? data.user_submission.filter((item) => item.student_id === child.student_id) : [];
  const accepted = childSubmissions.filter((item) => item.status === "Accepted").length;
  const progress = (accepted / Math.max(childSubmissions.length, 1)) * 100;

  return (
    <>
      <MetricGrid metrics={getParentMetrics(data)} />
      <Section title="Selected child">
        {child ? (
          <Panel>
            <Text style={{ color: colors.ink, fontSize: 18, fontWeight: "900" }}>{child.full_name}</Text>
            <Text style={{ color: colors.muted, fontSize: 13 }}>student_id: {child.student_id} - status: {child.status}</Text>
            <ProgressBar value={progress} tone={progress > 70 ? "green" : "amber"} />
          </Panel>
        ) : (
          <EmptyState title="No students" body="Bảng students chưa có dữ liệu." />
        )}
      </Section>
      <Section title="Current lessons">
        {data.lessons.length === 0 ? <EmptyState title="No lessons" body="Bảng lessons chưa có dữ liệu." /> : null}
        {data.lessons.map((lesson) => (
          <RowItem
            key={lesson.lesson_id}
            icon="book-outline"
            title={lesson.lesson_name}
            subtitle={`${formatDateTime(lesson.start_time)} - ${formatDateTime(lesson.end_time)}`}
            meta="lessons"
            tone="blue"
          />
        ))}
      </Section>
      <Section title="Recent submissions">
        {childSubmissions.length === 0 ? <EmptyState title="No submissions" body="Không có user_submission cho học sinh hiện tại." /> : null}
        {childSubmissions.map((submission) => {
          const problem = problemForSubmission(data, submission);
          return (
            <RowItem
              key={submission.id}
              icon="code-working-outline"
              title={problem?.full_name ?? submission.problem_id}
              subtitle={formatDateTime(submission.created_at)}
              meta={submission.status}
              tone={submission.status === "Accepted" ? "green" : "red"}
            />
          );
        })}
      </Section>
      <Section title="Needs review" action="user_submission">
        {submissionsNeedingReview(data).length === 0 ? <EmptyState title="No review items" body="Không có user_submission cần xem lại." /> : null}
        {submissionsNeedingReview(data).slice(0, 1).map((submission) => (
          <RowItem
            key={submission.id}
            icon="warning-outline"
            title={`Submission #${submission.id}`}
            subtitle={`problem_id: ${submission.problem_id}`}
            meta={submission.status}
            tone="red"
          />
        ))}
      </Section>
    </>
  );
}
