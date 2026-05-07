import { EmptyState, RowItem, Section } from "../../shared/components/ui";
import { submissionsNeedingReview } from "../../shared/data";
import { useDatabase } from "../../shared/store/databaseStore";

export function ParentAlertsScreen() {
  const { data } = useDatabase();

  return (
    <>
      <Section title="Alerts">
        <EmptyState title="No alerts table" body="Schema trong database hiện không có bảng alerts. Các mục cần chú ý được suy ra từ user_submission." />
      </Section>
      <Section title="Needs review" action="user_submission">
        {submissionsNeedingReview(data).length === 0 ? <EmptyState title="No review items" body="Không có user_submission cần xem lại." /> : null}
        {submissionsNeedingReview(data).map((submission) => (
          <RowItem
            key={submission.id}
            icon="alert-outline"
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
