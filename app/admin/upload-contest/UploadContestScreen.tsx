import { useState } from "react";
import { Alert } from "react-native";
import { Button, EmptyState, Field, Panel, RowItem, Section } from "../../shared/components/ui";
import { useDatabase } from "../../shared/store/databaseStore";
import { formatDateTime } from "../../shared/utils/format";

export function UploadContestScreen() {
  const { data } = useDatabase();
  const [lessonName, setLessonName] = useState("Binary search contest");
  const [start, setStart] = useState("2026-05-12 18:00");
  const [end, setEnd] = useState("2026-05-12 20:00");

  return (
    <>
      <Section title="Create lesson" action="lessons">
        <Panel>
          <Field label="lesson_name" value={lessonName} onChangeText={setLessonName} />
          <Field label="start_time" value={start} onChangeText={setStart} />
          <Field label="end_time" value={end} onChangeText={setEnd} />
          <Button icon="add-circle-outline" label="Create lesson" onPress={() => Alert.alert("Lesson ready", "This writes to lessons and lesson_problem.")} />
        </Panel>
      </Section>
      <Section title="Problem picker" action="lesson_problem">
        {data.problems.length === 0 ? <EmptyState title="No problems" body="Bảng problems chưa có dữ liệu." /> : null}
        {data.problems.map((problem) => (
          <RowItem key={problem.problem_id} icon="add-outline" title={problem.full_name} subtitle={`problem_id: ${problem.problem_id}`} meta="Add" tone="blue" />
        ))}
      </Section>
      <Section title="Scheduled lessons">
        {data.lessons.length === 0 ? <EmptyState title="No lessons" body="Bảng lessons chưa có dữ liệu." /> : null}
        {data.lessons.map((lesson) => (
          <RowItem
            key={lesson.lesson_id}
            icon="calendar-number-outline"
            title={lesson.lesson_name}
            subtitle={`${formatDateTime(lesson.start_time)} - ${formatDateTime(lesson.end_time)}`}
            meta="lessons"
            tone="green"
          />
        ))}
      </Section>
    </>
  );
}
