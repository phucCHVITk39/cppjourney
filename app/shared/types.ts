export type Role = "admin" | "parent";

export type AuthRoute = "login" | "otp" | "forgot-password" | "logout";
export type AdminRoute =
  | "dashboard"
  | "classes"
  | "upload-problem"
  | "upload-contest"
  | "quizzes"
  | "notifications"
  | "alerts"
  | "settings";
export type ParentRoute = "dashboard" | "classes" | "notifications" | "alerts" | "quizzes" | "settings";

export type Language = "vi" | "en";
export type OjProvider = "dmoj" | "vnoj" | "ptcoding";

export type AppSettings = {
  language: Language;
  ojProvider: OjProvider;
  ojUrl: string;
};

export type Session = {
  token: string;
  profileId: string;
  email: string;
  userName: string;
  role: Role;
  organizationId: string;
};

export type Profile = {
  id: string;
  email: string;
  user_name: string;
  role: string;
  status: string;
  created_at: string;
};

export type MemberOrganization = {
  profile_id: string;
  organization_id: string;
  role: string;
  member_org_id: string;
};

export type Organization = {
  organization_id: string;
  org_name: string;
  created_at: string;
  dmoj_id: string;
};

export type Dmoj = {
  dmoj_id: string;
  dmoj_url: string;
  dmoj_user_name: string;
  dmoj_password: string;
  created_at: string;
};

export type Teacher = {
  teacher_id: string;
  created_at: string;
};

export type Student = {
  student_id: string;
  full_name: string;
  status: string;
  birth: string;
  gender: string;
  teacher_id: string;
};

export type Lesson = {
  lesson_id: string;
  organization_id: string;
  lesson_name: string;
  start_time: string;
  end_time: string;
  created_at: string;
};

export type Problem = {
  problem_id: string;
  full_name: string;
  created_at: string;
  dmoj_id: string;
};

export type Tag = {
  tag_id: string;
  tag_name: string;
  created_at: string;
};

export type ProblemsTag = {
  problem_id: string;
  tag_id: string;
  created_at: string;
};

export type LessonProblem = {
  id: number;
  lesson_id: string;
  problem_id: string;
};

export type UserSubmission = {
  id: number;
  student_id: string;
  problem_id: string;
  created_at: string;
  point: number;
  status: string;
  lesson_id: string;
};

export type DatabaseSnapshot = {
  profiles: Profile[];
  member_organizations: MemberOrganization[];
  organizations: Organization[];
  dmojs: Dmoj[];
  teachers: Teacher[];
  students: Student[];
  lessons: Lesson[];
  problems: Problem[];
  tags: Tag[];
  problems_tags: ProblemsTag[];
  lesson_problem: LessonProblem[];
  user_submission: UserSubmission[];
};

export type Metric = {
  label: string;
  value: string;
  helper: string;
  tone: "blue" | "green" | "amber" | "red" | "ink";
};
