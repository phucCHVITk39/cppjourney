import { useState } from "react";
import { Alert, Text } from "react-native";
import { Button, Field, Panel, colors } from "../../shared/components/ui";
import { useSettings } from "../../shared/store/settingsStore";

export function ForgotPasswordScreen({ onBack }: { onBack: () => void }) {
  const { t } = useSettings();
  const [email, setEmail] = useState("parent@example.com");

  return (
    <Panel>
      <Text style={{ color: colors.ink, fontSize: 21, fontWeight: "900" }}>{t("resetTitle")}</Text>
      <Text style={{ color: colors.muted, fontSize: 13, lineHeight: 19 }}>{t("resetBody")}</Text>
      <Field label="Email" value={email} onChangeText={setEmail} />
      <Button icon="mail-outline" label={t("sendReset")} onPress={() => Alert.alert("Reset requested", "Backend integration point is ready.")} />
      <Button label={t("back")} variant="ghost" onPress={onBack} />
    </Panel>
  );
}
