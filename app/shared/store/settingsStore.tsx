import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import * as SecureStore from "expo-secure-store";
import { AppSettings, Language, OjProvider } from "../types";

const SETTINGS_KEY = "learning-progress-settings";

export const ojDefaults: Record<OjProvider, string> = {
  dmoj: "https://dmoj.ca",
  vnoj: "https://oj.vnoi.info",
  ptcoding: "https://ptcoding.vn"
};

const defaultSettings: AppSettings = {
  language: "vi",
  ojProvider: "dmoj",
  ojUrl: ojDefaults.dmoj
};

type SettingsContextValue = {
  settings: AppSettings;
  setLanguage: (language: Language) => Promise<void>;
  setOjProvider: (provider: OjProvider) => Promise<void>;
  setOjUrl: (url: string) => Promise<void>;
  resetOjUrl: () => Promise<void>;
  t: (key: TranslationKey) => string;
};

const translations = {
  vi: {
    appName: "Theo dõi học tập",
    authModule: "Xác thực",
    loginTitle: "Đăng nhập",
    loginBody: "Dùng tài khoản giáo viên hoặc phụ huynh từ bảng profiles.",
    continue: "Tiếp tục",
    forgotPassword: "Quên mật khẩu",
    otpTitle: "Xác thực OTP",
    otpBody: "Xác nhận đăng nhập cho",
    verify: "Xác nhận",
    back: "Quay lại",
    resetTitle: "Quên mật khẩu",
    resetBody: "Yêu cầu liên kết đặt lại mật khẩu cho email trong profiles.",
    sendReset: "Gửi liên kết",
    adminPortal: "Cổng quản trị",
    parentPortal: "Cổng phụ huynh",
    dashboard: "Tổng quan",
    classes: "Lớp học",
    problem: "Bài OJ",
    contest: "Buổi học",
    quizzes: "Quiz",
    notify: "Thông báo",
    alerts: "Cảnh báo",
    settings: "Cài đặt",
    logout: "Đăng xuất",
    openMenu: "Mở menu",
    closeMenu: "Đóng menu",
    settingsTitle: "Cài đặt ứng dụng",
    settingsSubtitle: "Cấu hình OJ và ngôn ngữ hiển thị.",
    ojProvider: "Nền tảng OJ",
    ojUrl: "Địa chỉ OJ",
    language: "Ngôn ngữ",
    vietnamese: "Tiếng Việt",
    english: "English",
    resetOjUrl: "Dùng URL mặc định",
    currentConfig: "Cấu hình hiện tại",
    savedLocally: "Lưu cục bộ trên thiết bị"
  },
  en: {
    appName: "Learning Progress",
    authModule: "Auth",
    loginTitle: "Sign in",
    loginBody: "Use a teacher or parent account from the profiles table.",
    continue: "Continue",
    forgotPassword: "Forgot password",
    otpTitle: "OTP verification",
    otpBody: "Confirm login for",
    verify: "Verify",
    back: "Back",
    resetTitle: "Forgot password",
    resetBody: "Request a reset link for a profiles email.",
    sendReset: "Send reset link",
    adminPortal: "Admin Portal",
    parentPortal: "Parent Portal",
    dashboard: "Dashboard",
    classes: "Classes",
    problem: "Problem",
    contest: "Lesson",
    quizzes: "Quizzes",
    notify: "Notify",
    alerts: "Alerts",
    settings: "Settings",
    logout: "Logout",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    settingsTitle: "App Settings",
    settingsSubtitle: "Configure OJ platform and display language.",
    ojProvider: "OJ platform",
    ojUrl: "OJ URL",
    language: "Language",
    vietnamese: "Tiếng Việt",
    english: "English",
    resetOjUrl: "Use default URL",
    currentConfig: "Current config",
    savedLocally: "Saved locally on this device"
  }
};

export type TranslationKey = keyof typeof translations.vi;

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettingsState] = useState<AppSettings>(defaultSettings);

  useEffect(() => {
    loadSettings().then(setSettingsState);
  }, []);

  async function commit(nextSettings: AppSettings) {
    setSettingsState(nextSettings);
    try {
      await SecureStore.setItemAsync(SETTINGS_KEY, JSON.stringify(nextSettings));
    } catch {
      return;
    }
  }

  async function setLanguage(language: Language) {
    await commit({ ...settings, language });
  }

  async function setOjProvider(ojProvider: OjProvider) {
    await commit({ ...settings, ojProvider, ojUrl: ojDefaults[ojProvider] });
  }

  async function setOjUrl(ojUrl: string) {
    await commit({ ...settings, ojUrl });
  }

  async function resetOjUrl() {
    await commit({ ...settings, ojUrl: ojDefaults[settings.ojProvider] });
  }

  function t(key: TranslationKey) {
    return translations[settings.language][key];
  }

  const value = useMemo(
    () => ({ settings, setLanguage, setOjProvider, setOjUrl, resetOjUrl, t }),
    [settings]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const value = useContext(SettingsContext);
  if (!value) {
    throw new Error("useSettings must be used within SettingsProvider.");
  }
  return value;
}

async function loadSettings(): Promise<AppSettings> {
  try {
    const raw = await SecureStore.getItemAsync(SETTINGS_KEY);
    if (!raw) return defaultSettings;
    return { ...defaultSettings, ...(JSON.parse(raw) as Partial<AppSettings>) };
  } catch {
    return defaultSettings;
  }
}
