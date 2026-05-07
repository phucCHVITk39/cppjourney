import { EmptyState, RowItem, Section } from "../../shared/components/ui";
import { useDatabase } from "../../shared/store/databaseStore";
import { useSettings } from "../../shared/store/settingsStore";

export function ParentNotificationsScreen() {
  const { data } = useDatabase();
  const { t } = useSettings();

  return (
    <>
      <Section title={t("notifications")}>
        <EmptyState title={t("no_notifications_table")} body={t("no_notifications_table")} />
      </Section>
      <Section title={t("your_profile_source")} action={"profiles"}>
        {data.profiles.length === 0 ? <EmptyState title={t("no_profiles")} body={t("no_profiles")} /> : null}
        {data.profiles.filter((profile) => profile.role === "parent").map((profile) => {
          const member = data.member_organizations.find((item) => item.profile_id === profile.id);
          return (
            <RowItem
              key={profile.id}
              icon="person-outline"
              title={profile.email}
              subtitle={`organization_id: ${member?.organization_id ?? "none"}`}
              meta={profile.status}
              tone="green"
            />
          );
        })}
      </Section>
    </>
  );
}
