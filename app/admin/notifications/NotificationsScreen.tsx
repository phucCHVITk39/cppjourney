import { EmptyState, RowItem, Section } from "../../shared/components/ui";
import { useDatabase } from "../../shared/store/databaseStore";

export function AdminNotificationsScreen() {
  const { data } = useDatabase();

  return (
    <>
      <Section title="Notifications">
        <EmptyState title="No notifications table" body="Schema trong database hiện không có bảng notifications. Màn hình này không hiển thị thông báo giả." />
      </Section>
      <Section title="Available recipients" action="profiles / member_organizations">
        {data.member_organizations.length === 0 ? <EmptyState title="No members" body="Bảng member_organizations chưa có dữ liệu." /> : null}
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
