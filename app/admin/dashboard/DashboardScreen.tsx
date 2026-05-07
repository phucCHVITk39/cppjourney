import { Text } from "react-native";
import { Badge, EmptyState, MetricGrid, Panel, ProgressBar, RowItem, Section, colors } from "../../shared/components/ui";
import { getAdminMetrics, submissionsNeedingReview } from "../../shared/data";
import { useDatabase } from "../../shared/store/databaseStore";
import { formatDateTime, percent } from "../../shared/utils/format";

export function AdminDashboardScreen() {
  const { data, error } = useDatabase();
  const submissions = data.user_submission;
  const accepted = submissions.filter((item) => item.status === "Accepted").length;
  const completion = (accepted / Math.max(submissions.length, 1)) * 100;
  const org = data.organizations[0];
  const dmoj = data.dmojs.find((item) => item.dmoj_id === org?.dmoj_id) ?? data.dmojs[0];

  return (
    <>
      {error ? <EmptyState title="Database error" body={error} /> : null}
      <MetricGrid metrics={getAdminMetrics(data)} />
      <Section title="Organization and DMOJ" action="organizations / dmojs">
        {org && dmoj ? (
          <Panel>
            <Text style={{ color: colors.ink, fontSize: 17, fontWeight: "900" }}>{org.org_name}</Text>
            <Text style={{ color: colors.muted, fontSize: 13 }}>{dmoj.dmoj_url}</Text>
            <Badge label={`dmoj_user_name: ${dmoj.dmoj_user_name}`} tone="blue" />
          </Panel>
        ) : (
          <EmptyState title="No organization rows" body="Không có dữ liệu trong organizations hoặc dmojs." />
        )}
      </Section>
      <Section title="Submission health" action={percent(completion)}>
        <Panel>
          <ProgressBar value={completion} tone={completion > 70 ? "green" : "amber"} />
          <Text style={{ color: colors.muted, fontSize: 13 }}>{accepted} accepted from {submissions.length} latest submissions.</Text>
        </Panel>
      </Section>
      <Section title="Upcoming lessons">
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
      <Section title="Submissions needing review" action="user_submission">
        {submissionsNeedingReview(data).length === 0 ? <EmptyState title="No review items" body="Không có user_submission cần xem lại." /> : null}
        {submissionsNeedingReview(data).map((submission) => (
          <RowItem
            key={submission.id}
            icon="warning-outline"
            title={`Submission #${submission.id}`}
            subtitle={`student_id: ${submission.student_id} - problem_id: ${submission.problem_id}`}
            meta={submission.status}
            tone="red"
          />
        ))}
      </Section>
    </>
  );
}
