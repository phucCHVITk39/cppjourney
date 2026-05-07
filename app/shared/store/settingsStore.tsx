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
    savedLocally: "Lưu cục bộ trên thiết bị",
    // additional UI strings (vi)
    no_quizzes_table: "Bảng quizzes không tồn tại",
    no_quizzes_table_body: "Schema trong database hiện không có bảng quizzes. Màn hình này chỉ hiển thị bài trong lesson_problem.",
    no_lesson_problem_rows: "Bảng lesson_problem chưa có dữ liệu.",
    lessonProblems: "Bài trong lesson",
    notifications: "Thông báo",
    no_notifications_table: "Schema trong database hiện không có bảng notifications. Không có dữ liệu thông báo để hiển thị.",
    no_profiles: "Bảng profiles chưa có dữ liệu.",
    your_profile_source: "Nguồn profile của bạn",
    selected_child: "Học sinh được chọn",
    no_students: "Bảng students chưa có dữ liệu.",
    current_lessons: "Buổi học hiện tại",
    no_lessons: "Bảng lessons chưa có dữ liệu.",
    recent_submissions: "Bài nộp gần đây",
    no_submissions: "Bảng user_submission chưa có dữ liệu.",
    needs_review: "Cần xem lại",
    no_review_items: "Không có user_submission cần xem lại.",
    teacher: "Giáo viên",
    latest_submissions: "Bài nộp mới nhất",
    no_teachers: "Bảng teachers chưa có dữ liệu.",
    alerts: "Cảnh báo",
    no_alerts_table: "Schema trong database hiện không có bảng alerts. Các mục cần chú ý được suy ra từ user_submission.",
    derived_from_user_submission: "Suy ra từ user_submission",
    available_recipients: "Người nhận có sẵn",
    no_members: "Bảng member_organizations chưa có dữ liệu.",
    organization_and_dmoj: "Tổ chức và DMOJ",
    no_organization_rows: "Không có dữ liệu trong organizations hoặc dmojs.",
    submission_health: "Tình trạng nộp bài",
    submission_health_action: "Tỷ lệ hoàn thành",
    upcoming_lessons: "Buổi học sắp tới",
    submissions_needing_review: "Bài cần xem lại",
    no_problems: "Bảng problems chưa có dữ liệu.",
    no_tags: "Bảng tags chưa có dữ liệu.",
    create_problem: "Tạo bài",
    create_lesson: "Tạo buổi học",
    problem_picker: "Chọn bài",
    scheduled_lessons: "Buổi đã lên lịch",
    classes_and_lessons: "Lớp và buổi học",
    child_submissions: "Bài nộp của học sinh",
    database_error: "Lỗi cơ sở dữ liệu",
    no_review_items_short: "Không có mục cần xem lại",
    no_quizzes_table_short: "Không có quizzes"
    ,
    existing_problems: "Bài đã tồn tại",
    tags: "Thẻ"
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
    savedLocally: "Saved locally on this device",
    // additional UI strings (en)
    no_quizzes_table: "No quizzes table",
    no_quizzes_table_body: "Database schema has no quizzes table. This view shows lesson_problem instead.",
    no_lesson_problem_rows: "No lesson_problem rows",
    lessonProblems: "Lesson problems",
    notifications: "Notifications",
    no_notifications_table: "Database schema has no notifications table. No notification data to show.",
    no_profiles: "No profiles",
    your_profile_source: "Your profile source",
    selected_child: "Selected child",
    no_students: "No students",
    current_lessons: "Current lessons",
    no_lessons: "No lessons",
    recent_submissions: "Recent submissions",
    no_submissions: "No submissions",
    needs_review: "Needs review",
    no_review_items: "No review items",
    teacher: "Teacher",
    latest_submissions: "Latest submissions",
    no_teachers: "No teachers",
    alerts: "Alerts",
    no_alerts_table: "Database schema has no alerts table. Items are inferred from user_submission.",
    derived_from_user_submission: "Derived from user_submission",
    available_recipients: "Available recipients",
    no_members: "No member_organizations rows",
    organization_and_dmoj: "Organization and DMOJ",
    no_organization_rows: "No data in organizations or dmojs.",
    submission_health: "Submission health",
    submission_health_action: "Completion rate",
    upcoming_lessons: "Upcoming lessons",
    submissions_needing_review: "Submissions needing review",
    no_problems: "No problems",
    no_tags: "No tags",
    create_problem: "Create problem",
    create_lesson: "Create lesson",
    problem_picker: "Problem picker",
    scheduled_lessons: "Scheduled lessons",
    classes_and_lessons: "Classes and lessons",
    child_submissions: "Child submissions",
    database_error: "Database error",
    no_review_items_short: "No review items",
    no_quizzes_table_short: "No quizzes"
    ,
    existing_problems: "Existing problems",
    tags: "Tags"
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
