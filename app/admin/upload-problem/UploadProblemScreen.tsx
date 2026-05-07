import { useState } from "react";
import { Alert, View } from "react-native";
import { Button, EmptyState, Field, Panel, RowItem, Section } from "../../shared/components/ui";
import { tagsForProblem } from "../../shared/data";
import { useDatabase } from "../../shared/store/databaseStore";
import { useSettings } from "../../shared/store/settingsStore";

export function UploadProblemScreen() {
  const { data } = useDatabase();
  const { t } = useSettings();
  const [name, setName] = useState("C301 - Prefix Sum Practice");
  const [dmojId, setDmojId] = useState("");
  const [tagId, setTagId] = useState("");

  return (
    <>
      <Section title={t("create_problem")} action={"problems"}>
        <Panel>
          <Field label="Problem full_name" value={name} onChangeText={setName} />
          <Field label="dmoj_id" value={dmojId} onChangeText={setDmojId} />
          <Field label="tag_id for problems_tags" value={tagId} onChangeText={setTagId} />
          <View style={{ flexDirection: "row", gap: 8 }}>
            <Button label={t("create_problem")} icon="cloud-upload-outline" style={{ flex: 1 }} onPress={() => Alert.alert(t("create_problem"), "This writes to problems and problems_tags.")} />
          </View>
        </Panel>
      </Section>
      <Section title={t("existing_problems")}>
        {data.problems.length === 0 ? <EmptyState title={t("no_problems")} body={t("no_problems")} /> : null}
        {data.problems.map((problem) => (
          <RowItem
            key={problem.problem_id}
            icon="terminal-outline"
            title={problem.full_name}
            subtitle={tagsForProblem(data, problem).map((tag) => tag.tag_name).join(", ") || `dmoj_id: ${problem.dmoj_id}`}
            meta="problems"
            tone="green"
          />
        ))}
      </Section>
      <Section title={t("tags")}>
        {data.tags.length === 0 ? <EmptyState title={t("no_tags")} body={t("no_tags")} /> : null}
        {data.tags.map((item) => (
          <RowItem key={item.tag_id} icon="pricetag-outline" title={item.tag_name} subtitle={`tag_id: ${item.tag_id}`} meta="tags" tone="blue" />
        ))}
      </Section>
    </>
  );
}
