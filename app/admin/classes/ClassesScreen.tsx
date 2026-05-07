import { Badge, EmptyState, Panel, RowItem, Section } from "../../shared/components/ui";
import { useDatabase } from "../../shared/store/databaseStore";
import { formatDateTime } from "../../shared/utils/format";

export function AdminClassesScreen() {
  const { data } = useDatabase();
  const teacher = data.teachers[0];

  return (
    <>
      <Section title="Teacher">
        {teacher ? (
          <RowItem icon="school-outline" title={teacher.teacher_id} subtitle={`created_at: ${formatDateTime(teacher.created_at)}`} meta="teachers" tone="blue" />
        ) : (
          <EmptyState title="No teachers" body="Bảng teachers chưa có dữ liệu." />
        )}
      </Section>
      <Section title="Students" action="student table">
        {data.students.length === 0 ? <EmptyState title="No students" body="Bảng students chưa có dữ liệu." /> : null}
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
      <Section title="Latest submissions">
        {data.user_submission.length === 0 ? <EmptyState title="No submissions" body="Bảng user_submission chưa có dữ liệu." /> : null}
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
