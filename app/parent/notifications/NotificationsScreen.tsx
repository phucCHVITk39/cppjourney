import { EmptyState, RowItem, Section } from "../../shared/components/ui";
import { useDatabase } from "../../shared/store/databaseStore";

export function ParentNotificationsScreen() {
  const { data } = useDatabase();

  return (
    <>
      <Section title="Notifications">
        <EmptyState title="No notifications table" body="Schema trong database hiện không có bảng notifications. Không có dữ liệu thông báo để hiển thị." />
      </Section>
      <Section title="Your profile source" action="profiles">
        {data.profiles.length === 0 ? <EmptyState title="No profiles" body="Bảng profiles chưa có dữ liệu." /> : null}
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
