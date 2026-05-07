import { useState } from "react";
import { Alert } from "react-native";
import { Button, EmptyState, Field, Panel, RowItem, Section } from "../../shared/components/ui";
import { useDatabase } from "../../shared/store/databaseStore";
import { formatDateTime } from "../../shared/utils/format";
import { useSettings } from "../../shared/store/settingsStore";

export function UploadContestScreen() {
  const { data } = useDatabase();
  const { t } = useSettings();
  const [lessonName, setLessonName] = useState("Binary search contest");
  const [start, setStart] = useState("2026-05-12 18:00");
  const [end, setEnd] = useState("2026-05-12 20:00");

  return (
    <>
      <Section title={t("create_lesson")} action={"lessons"}>
        <Panel>
          <Field label="lesson_name" value={lessonName} onChangeText={setLessonName} />
          <Field label="start_time" value={start} onChangeText={setStart} />
          <Field label="end_time" value={end} onChangeText={setEnd} />
          <Button icon="add-circle-outline" label={t("create_lesson")} onPress={() => Alert.alert(t("create_lesson"), "This writes to lessons and lesson_problem.")} />
        </Panel>
      </Section>
      <Section title={t("problem_picker")} action={"lesson_problem"}>
        {data.problems.length === 0 ? <EmptyState title={t("no_problems")} body={t("no_problems")} /> : null}
        {data.problems.map((problem) => (
          <RowItem key={problem.problem_id} icon="add-outline" title={problem.full_name} subtitle={`problem_id: ${problem.problem_id}`} meta="Add" tone="blue" />
        ))}
      </Section>
      <Section title={t("scheduled_lessons")}>
        {data.lessons.length === 0 ? <EmptyState title={t("no_lessons")} body={t("no_lessons")} /> : null}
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
