import { Badge, EmptyState, Panel, RowItem, Section } from "../../shared/components/ui";
import { useDatabase } from "../../shared/store/databaseStore";
import { formatDateTime } from "../../shared/utils/format";
import { useSettings } from "../../shared/store/settingsStore";

export function AdminClassesScreen() {
  const { data } = useDatabase();
  const { t } = useSettings();
  const teacher = data.teachers[0];

  return (
    <>
      <Section title={t("teacher")}>
        {teacher ? (
          <RowItem icon="school-outline" title={teacher.teacher_id} subtitle={`created_at: ${formatDateTime(teacher.created_at)}`} meta="teachers" tone="blue" />
          ) : (
          <EmptyState title={t("no_teachers")} body={t("no_teachers")} />
        )}
      </Section>
      <Section title={t("classes")} action={"student table"}>
        {data.students.length === 0 ? <EmptyState title={t("no_students")} body={t("no_students")} /> : null}
        {data.students.map((student) => (
          <RowItem
            key={student.student_id}
            icon="person-outline"
            title={student.full_name}
            subtitle={`${student.gender} - birth ${student.birth} - teacher_id ${student.teacher_id}`}
            meta={student.status}
            tone={student.status === "attention" ? "amber" : "green"}
          />
        ))}
      </Section>
      <Section title={t("latest_submissions")}>
        {data.user_submission.length === 0 ? <EmptyState title={t("no_submissions")} body={t("no_submissions")} /> : null}
        {data.user_submission.map((submission) => (
          <RowItem
            key={submission.id}
            icon="code-slash-outline"
            title={`Submission #${submission.id}`}
            subtitle={`student_id: ${submission.student_id} - problem_id: ${submission.problem_id} - ${formatDateTime(submission.created_at)}`}
            meta={`${submission.point} pts`}
            tone={submission.status === "Accepted" ? "green" : submission.status === "Pending" ? "amber" : "red"}
          />
        ))}
      </Section>
      <Panel>
        <Badge label="students" tone="blue" />
        <Badge label="teachers" tone="green" />
        <Badge label="user_submission" tone="amber" />
      </Panel>
    </>
  );
}
