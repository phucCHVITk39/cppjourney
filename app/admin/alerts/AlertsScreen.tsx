import { EmptyState, RowItem, Section } from "../../shared/components/ui";
import { submissionsNeedingReview } from "../../shared/data";
import { useDatabase } from "../../shared/store/databaseStore";
import { formatDateTime } from "../../shared/utils/format";

export function AdminAlertsScreen() {
  const { data } = useDatabase();
  const reviewItems = submissionsNeedingReview(data);

  return (
    <>
      <Section title="Alerts">
        <EmptyState title="No alerts table" body="Schema trong database hiện không có bảng alerts. Các dòng bên dưới là trạng thái suy ra từ user_submission." />
      </Section>
      <Section title="Derived from user_submission">
        {reviewItems.map((submission) => (
          <RowItem
            key={submission.id}
            icon="alert-circle-outline"
            title={`Submission #${submission.id}`}
            subtitle={`${submission.status} - ${formatDateTime(submission.created_at)}`}
            meta={`${submission.point} pts`}
            tone="red"
          />
        ))}
      </Section>
    </>
  );
}
