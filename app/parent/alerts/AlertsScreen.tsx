import { EmptyState, RowItem, Section } from "../../shared/components/ui";
import { submissionsNeedingReview } from "../../shared/data";
import { useDatabase } from "../../shared/store/databaseStore";
import { useSettings } from "../../shared/store/settingsStore";

export function ParentAlertsScreen() {
  const { data } = useDatabase();
  const { t } = useSettings();

  return (
    <>
      <Section title={t("alerts")}>
        <EmptyState title={t("no_alerts_table")} body={t("no_alerts_table")} />
      </Section>
      <Section title={t("needs_review")} action={"user_submission"}>
        {submissionsNeedingReview(data).length === 0 ? <EmptyState title={t("no_review_items")} body={t("no_review_items")} /> : null}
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
