import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { Button, Field, Panel, colors } from "../../shared/components/ui";
import { loginDemo, saveSession } from "../../shared/store/authStore";
import { useSettings } from "../../shared/store/settingsStore";
import { Role, Session } from "../../shared/types";

export function LoginScreen({ onOtpRequested }: { onOtpRequested: (session: Session) => void }) {
  const { t } = useSettings();
  const [role, setRole] = useState<Role>("admin");
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("demo123");

  async function submit() {
    if (!email || !password) {
      Alert.alert("Missing information", "Please enter email and password.");
      return;
    }
    const session = await loginDemo(email, role);
    onOtpRequested(session);
  }

  return (
    <Panel>
      <Text style={styles.title}>{t("loginTitle")}</Text>
      <Text style={styles.body}>{t("loginBody")}</Text>
      <View style={styles.roleRow}>
        {(["admin", "parent"] as Role[]).map((item) => (
          <Pressable
            key={item}
            style={[styles.roleButton, role === item && styles.roleButtonActive]}
            onPress={() => {
              setRole(item);
              setEmail(item === "admin" ? "admin@example.com" : "parent@example.com");
            }}
          >
            <Text style={[styles.roleText, role === item && styles.roleTextActive]}>{item === "admin" ? "Admin" : "Parent"}</Text>
          </Pressable>
        ))}
      </View>
      <Field label="Email" value={email} onChangeText={setEmail} />
      <Field label="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <Button icon="log-in-outline" label={t("continue")} onPress={submit} />
    </Panel>
  );
}

export async function commitLogin(session: Session) {
  await saveSession(session);
}

const styles = StyleSheet.create({
  title: {
    color: colors.ink,
    fontSize: 22,
    fontWeight: "900"
  },
  body: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19
  },
  roleRow: {
    flexDirection: "row",
    gap: 8
  },
  roleButton: {
    alignItems: "center",
    backgroundColor: colors.panelSoft,
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    minHeight: 42,
    justifyContent: "center"
  },
  roleButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary
  },
  roleText: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "900"
  },
  roleTextActive: {
    color: "#fff"
  }
});
