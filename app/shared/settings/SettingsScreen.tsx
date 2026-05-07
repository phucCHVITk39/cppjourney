import { Pressable, StyleSheet, Text, View } from "react-native";
import { Badge, Button, Field, Panel, RowItem, Section, colors } from "../components/ui";
import { ojDefaults, useSettings } from "../store/settingsStore";
import { OjProvider } from "../types";

const ojProviders: Array<{ key: OjProvider; label: string; description: string }> = [
  { key: "dmoj", label: "DMOJ", description: "dmoj.ca compatible judge" },
  { key: "vnoj", label: "VNOJ", description: "oj.vnoi.info" },
  { key: "ptcoding", label: "PTCoding", description: "ptcoding.vn" }
];

export function SettingsScreen() {
  const { settings, setLanguage, setOjProvider, setOjUrl, resetOjUrl, t } = useSettings();

  return (
    <>
      <Section title={t("settingsTitle")} action={t("savedLocally")}>
        <Panel>
          <Text style={styles.lead}>{t("settingsSubtitle")}</Text>
          <RowItem
            icon="globe-outline"
            title={settings.ojProvider.toUpperCase()}
            subtitle={settings.ojUrl}
            meta={t("currentConfig")}
            tone="blue"
          />
        </Panel>
      </Section>

      <Section title={t("ojProvider")}>
        <View style={styles.choiceList}>
          {ojProviders.map((provider) => (
            <Choice
              key={provider.key}
              active={settings.ojProvider === provider.key}
              title={provider.label}
              subtitle={provider.description}
              onPress={() => void setOjProvider(provider.key)}
            />
          ))}
        </View>
      </Section>

      <Section title={t("ojUrl")} action={settings.ojProvider.toUpperCase()}>
        <Panel>
          <Field label={t("ojUrl")} value={settings.ojUrl} onChangeText={(value) => void setOjUrl(value)} />
          <Button label={t("resetOjUrl")} icon="refresh-outline" variant="secondary" onPress={() => void resetOjUrl()} />
          <View style={styles.defaults}>
            {ojProviders.map((provider) => (
              <Badge key={provider.key} label={`${provider.label}: ${ojDefaults[provider.key]}`} tone={provider.key === settings.ojProvider ? "blue" : "ink"} />
            ))}
          </View>
        </Panel>
      </Section>

      <Section title={t("language")}>
        <View style={styles.choiceList}>
          <Choice
            active={settings.language === "vi"}
            title={t("vietnamese")}
            subtitle="Giao diện tiếng Việt"
            onPress={() => void setLanguage("vi")}
          />
          <Choice
            active={settings.language === "en"}
            title={t("english")}
            subtitle="English interface"
            onPress={() => void setLanguage("en")}
          />
        </View>
      </Section>
    </>
  );
}

function Choice({
  active,
  title,
  subtitle,
  onPress
}: {
  active: boolean;
  title: string;
  subtitle: string;
  onPress: () => void;
}) {
  return (
    <Pressable style={({ pressed }) => [styles.choice, active && styles.choiceActive, pressed && styles.pressed]} onPress={onPress}>
      <View style={[styles.radio, active && styles.radioActive]}>
        {active ? <View style={styles.radioDot} /> : null}
      </View>
      <View style={styles.choiceCopy}>
        <Text style={[styles.choiceTitle, active && styles.choiceTitleActive]} numberOfLines={1}>{title}</Text>
        <Text style={styles.choiceSubtitle} numberOfLines={2}>{subtitle}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  lead: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19
  },
  choiceList: {
    gap: 10
  },
  choice: {
    alignItems: "center",
    backgroundColor: colors.panel,
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    gap: 12,
    minHeight: 70,
    paddingHorizontal: 14
  },
  choiceActive: {
    backgroundColor: "#eef8fb",
    borderColor: colors.primary
  },
  pressed: {
    opacity: 0.78
  },
  radio: {
    alignItems: "center",
    borderColor: colors.line,
    borderRadius: 999,
    borderWidth: 2,
    height: 24,
    justifyContent: "center",
    width: 24
  },
  radioActive: {
    borderColor: colors.primary
  },
  radioDot: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    height: 10,
    width: 10
  },
  choiceCopy: {
    flex: 1,
    minWidth: 0
  },
  choiceTitle: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: "900"
  },
  choiceTitleActive: {
    color: colors.primary
  },
  choiceSubtitle: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 3
  },
  defaults: {
    gap: 8
  }
});
