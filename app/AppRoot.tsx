import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AdminAlertsScreen } from "./admin/alerts/AlertsScreen";
import { AdminClassesScreen } from "./admin/classes/ClassesScreen";
import { AdminDashboardScreen } from "./admin/dashboard/DashboardScreen";
import { AdminNotificationsScreen } from "./admin/notifications/NotificationsScreen";
import { AdminQuizzesScreen } from "./admin/quizzes/QuizzesScreen";
import { UploadContestScreen } from "./admin/upload-contest/UploadContestScreen";
import { UploadProblemScreen } from "./admin/upload-problem/UploadProblemScreen";
import { ForgotPasswordScreen } from "./auth/forgot-password/ForgotPasswordScreen";
import { LoginScreen } from "./auth/login/LoginScreen";
import { logout } from "./auth/logout/logout";
import { OtpScreen } from "./auth/otp/OtpScreen";
import { ParentAlertsScreen } from "./parent/alerts/AlertsScreen";
import { ParentClassesScreen } from "./parent/classes/ClassesScreen";
import { ParentDashboardScreen } from "./parent/dashboard/DashboardScreen";
import { ParentNotificationsScreen } from "./parent/notifications/NotificationsScreen";
import { ParentQuizzesScreen } from "./parent/quizzes/QuizzesScreen";
import { Button, IconButton, MobileMenu, colors } from "./shared/components/ui";
import { PortalLayout } from "./shared/layouts/PortalLayout";
import { SettingsScreen } from "./shared/settings/SettingsScreen";
import { loadSession } from "./shared/store/authStore";
import { DatabaseProvider } from "./shared/store/databaseStore";
import { TranslationKey, useSettings } from "./shared/store/settingsStore";
import { AdminRoute, AuthRoute, ParentRoute, Session } from "./shared/types";

const adminTabs: Array<{ key: AdminRoute; labelKey: TranslationKey; icon: keyof typeof Ionicons.glyphMap }> = [
  { key: "dashboard", labelKey: "dashboard", icon: "grid-outline" },
  { key: "classes", labelKey: "classes", icon: "people-outline" },
  { key: "upload-problem", labelKey: "problem", icon: "cloud-upload-outline" },
  { key: "upload-contest", labelKey: "contest", icon: "calendar-outline" },
  { key: "quizzes", labelKey: "quizzes", icon: "clipboard-outline" },
  { key: "notifications", labelKey: "notify", icon: "notifications-outline" },
  { key: "alerts", labelKey: "alerts", icon: "alert-circle-outline" },
  { key: "settings", labelKey: "settings", icon: "settings-outline" }
];

const parentTabs: Array<{ key: ParentRoute; labelKey: TranslationKey; icon: keyof typeof Ionicons.glyphMap }> = [
  { key: "dashboard", labelKey: "dashboard", icon: "home-outline" },
  { key: "classes", labelKey: "classes", icon: "book-outline" },
  { key: "notifications", labelKey: "notify", icon: "notifications-outline" },
  { key: "alerts", labelKey: "alerts", icon: "warning-outline" },
  { key: "quizzes", labelKey: "quizzes", icon: "help-buoy-outline" },
  { key: "settings", labelKey: "settings", icon: "settings-outline" }
];

export function AppRoot() {
  const { t } = useSettings();
  const [booting, setBooting] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  const [authRoute, setAuthRoute] = useState<AuthRoute>("login");
  const [pendingSession, setPendingSession] = useState<Session | null>(null);

  useEffect(() => {
    loadSession()
      .then(setSession)
      .finally(() => setBooting(false));
  }, []);

  if (booting) {
    return (
      <View style={styles.boot}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  if (!session) {
    return (
      <PortalLayout title={t("appName")} eyebrow={t("authModule")}>
        {authRoute === "login" ? (
          <>
            <LoginScreen
              onOtpRequested={(nextSession) => {
                setPendingSession(nextSession);
                setAuthRoute("otp");
              }}
            />
            <Button label={t("forgotPassword")} variant="ghost" onPress={() => setAuthRoute("forgot-password")} />
          </>
        ) : null}
        {authRoute === "otp" && pendingSession ? (
          <OtpScreen pendingSession={pendingSession} onVerified={setSession} onBack={() => setAuthRoute("login")} />
        ) : null}
        {authRoute === "forgot-password" ? <ForgotPasswordScreen onBack={() => setAuthRoute("login")} /> : null}
      </PortalLayout>
    );
  }

  return (
    <DatabaseProvider>
      <PortalShell session={session} onLogout={() => setSession(null)} />
    </DatabaseProvider>
  );
}

function PortalShell({ session, onLogout }: { session: Session; onLogout: () => void }) {
  const { t } = useSettings();
  const [adminRoute, setAdminRoute] = useState<AdminRoute>("dashboard");
  const [parentRoute, setParentRoute] = useState<ParentRoute>("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const isAdmin = session.role === "admin";
  const activeLabel = useMemo(() => {
    const items = isAdmin ? adminTabs : parentTabs;
    const key = isAdmin ? adminRoute : parentRoute;
    const item = items.find((menuItem) => menuItem.key === key);
    return item ? t(item.labelKey) : t("dashboard");
  }, [adminRoute, isAdmin, parentRoute, t]);

  async function handleLogout() {
    await logout();
    onLogout();
  }

  function selectAdminRoute(route: AdminRoute) {
    setAdminRoute(route);
    setMenuOpen(false);
  }

  function selectParentRoute(route: ParentRoute) {
    setParentRoute(route);
    setMenuOpen(false);
  }

  return (
    <PortalLayout
      title={isAdmin ? t("adminPortal") : t("parentPortal")}
      eyebrow={`${activeLabel} - ${session.userName}`}
      right={<IconButton icon={menuOpen ? "close-outline" : "menu-outline"} label={menuOpen ? t("closeMenu") : t("openMenu")} active={menuOpen} onPress={() => setMenuOpen((value) => !value)} />}
      menu={
        menuOpen && isAdmin ? (
          <MobileMenu items={adminTabs.map((item) => ({ ...item, label: t(item.labelKey) }))} active={adminRoute} onChange={selectAdminRoute} onLogout={handleLogout} logoutLabel={t("logout")} />
        ) : menuOpen ? (
          <MobileMenu items={parentTabs.map((item) => ({ ...item, label: t(item.labelKey) }))} active={parentRoute} onChange={selectParentRoute} onLogout={handleLogout} logoutLabel={t("logout")} />
        ) : (
          undefined
        )
      }
    >
      {isAdmin ? <AdminRouter route={adminRoute} /> : <ParentRouter route={parentRoute} />}
    </PortalLayout>
  );
}

function AdminRouter({ route }: { route: AdminRoute }) {
  if (route === "settings") return <SettingsScreen />;
  if (route === "classes") return <AdminClassesScreen />;
  if (route === "upload-problem") return <UploadProblemScreen />;
  if (route === "upload-contest") return <UploadContestScreen />;
  if (route === "quizzes") return <AdminQuizzesScreen />;
  if (route === "notifications") return <AdminNotificationsScreen />;
  if (route === "alerts") return <AdminAlertsScreen />;
  return <AdminDashboardScreen />;
}

function ParentRouter({ route }: { route: ParentRoute }) {
  if (route === "settings") return <SettingsScreen />;
  if (route === "classes") return <ParentClassesScreen />;
  if (route === "notifications") return <ParentNotificationsScreen />;
  if (route === "alerts") return <ParentAlertsScreen />;
  if (route === "quizzes") return <ParentQuizzesScreen />;
  return <ParentDashboardScreen />;
}

const styles = StyleSheet.create({
  boot: {
    alignItems: "center",
    backgroundColor: colors.bg,
    flex: 1,
    justifyContent: "center"
  }
});
