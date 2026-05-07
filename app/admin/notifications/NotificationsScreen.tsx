import { EmptyState, RowItem, Section } from "../../shared/components/ui";
import { useDatabase } from "../../shared/store/databaseStore";
import { useSettings } from "../../shared/store/settingsStore";

export function AdminNotificationsScreen() {
  const { data } = useDatabase();
  const { t } = useSettings();

  return (
    <>
      <Section title={t("notifications")}>
        <EmptyState title={t("no_notifications_table")} body={t("no_notifications_table")} />
      </Section>
      <Section title={t("available_recipients")} action={"profiles / member_organizations"}>
        {data.member_organizations.length === 0 ? <EmptyState title={t("no_members")} body={t("no_members")} /> : null}
        {data.member_organizations.map((member) => {
          const profile = data.profiles.find((item) => item.id === member.profile_id);
          return (
            <RowItem
              key={member.member_org_id}
              icon="person-circle-outline"
              title={profile?.email ?? member.profile_id}
              subtitle={`organization_id: ${member.organization_id}`}
              meta={member.role}
              tone={member.role === "admin" ? "blue" : "green"}
            />
          );
        })}
      </Section>
    </>
  );
}
