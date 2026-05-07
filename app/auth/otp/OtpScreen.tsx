import { useState } from "react";
import { Alert, Text } from "react-native";
import { Button, Field, Panel, colors } from "../../shared/components/ui";
import { useSettings } from "../../shared/store/settingsStore";
import { Session } from "../../shared/types";
import { commitLogin } from "../login/LoginScreen";

export function OtpScreen({
  pendingSession,
  onVerified,
  onBack
}: {
  pendingSession: Session;
  onVerified: (session: Session) => void;
  onBack: () => void;
}) {
  const { t } = useSettings();
  const [otp, setOtp] = useState("");

  async function verify() {
    if (otp.length < 4) {
      Alert.alert("OTP required", "Enter any 4 digits for the mock flow.");
      return;
    }
    await commitLogin(pendingSession);
    onVerified(pendingSession);
  }

  return (
    <Panel>
      <Text style={{ color: colors.ink, fontSize: 21, fontWeight: "900" }}>{t("otpTitle")}</Text>
      <Text style={{ color: colors.muted, fontSize: 13, lineHeight: 19 }}>{t("otpBody")} {pendingSession.email}.</Text>
      <Field label="OTP code" value={otp} onChangeText={setOtp} placeholder="1234" />
      <Button icon="shield-checkmark-outline" label={t("verify")} onPress={verify} />
      <Button label={t("back")} variant="ghost" onPress={onBack} />
    </Panel>
  );
}
