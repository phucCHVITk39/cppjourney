import { Text } from "react-native";
import { EmptyState, MetricGrid, Panel, ProgressBar, RowItem, Section, colors } from "../../shared/components/ui";
import { getParentMetrics, problemForSubmission, submissionsNeedingReview } from "../../shared/data";
import { useDatabase } from "../../shared/store/databaseStore";
import { formatDateTime } from "../../shared/utils/format";
import { useSettings } from "../../shared/store/settingsStore";

export function ParentDashboardScreen() {
  const { data } = useDatabase();
  const { t } = useSettings();
  const child = data.students[0];
  const childSubmissions = child ? data.user_submission.filter((item) => item.student_id === child.student_id) : [];
  const accepted = childSubmissions.filter((item) => item.status === "Accepted").length;
  const progress = (accepted / Math.max(childSubmissions.length, 1)) * 100;

  return (
    <>
      <MetricGrid metrics={getParentMetrics(data)} />
      <Section title={t("selected_child")}>
        {child ? (
          <Panel>
            <Text style={{ color: colors.ink, fontSize: 18, fontWeight: "900" }}>{child.full_name}</Text>
            <Text style={{ color: colors.muted, fontSize: 13 }}>student_id: {child.student_id} - status: {child.status}</Text>
            <ProgressBar value={progress} tone={progress > 70 ? "green" : "amber"} />
          </Panel>
        ) : (
          <EmptyState title={t("no_students")} body={t("no_students")} />
        )}
      </Section>
      <Section title={t("current_lessons")}>
        {data.lessons.length === 0 ? <EmptyState title={t("no_lessons")} body={t("no_lessons")} /> : null}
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
      <Section title={t("recent_submissions") }>
        {childSubmissions.length === 0 ? <EmptyState title={t("no_submissions")} body={t("no_submissions")} /> : null}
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
      <Section title={t("needs_review")} action={"user_submission"}>
        {submissionsNeedingReview(data).length === 0 ? <EmptyState title={t("no_review_items")} body={t("no_review_items")} /> : null}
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
