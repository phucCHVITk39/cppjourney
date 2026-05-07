import { EmptyState, RowItem, Section } from "../../shared/components/ui";
import { submissionsNeedingReview } from "../../shared/data";
import { useDatabase } from "../../shared/store/databaseStore";
import { formatDateTime } from "../../shared/utils/format";
import { useSettings } from "../../shared/store/settingsStore";

export function AdminAlertsScreen() {
  const { data } = useDatabase();
  const { t } = useSettings();
  const reviewItems = submissionsNeedingReview(data);

  return (
    <>
      <Section title={t("alerts")}>
        <EmptyState title={t("no_alerts_table")} body={t("no_alerts_table")} />
      </Section>
      <Section title={t("derived_from_user_submission")}>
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
