import { DatabaseSnapshot, Metric, Problem, ProblemsTag, Tag, UserSubmission } from "./types";

export const emptyDatabaseSnapshot: DatabaseSnapshot = {
  profiles: [],
  member_organizations: [],
  organizations: [],
  dmojs: [],
  teachers: [],
  students: [],
  lessons: [],
  problems: [],
  tags: [],
  problems_tags: [],
  lesson_problem: [],
  user_submission: []
};

export function tagsForProblem(
  snapshot: DatabaseSnapshot,
  problem: Problem,
  links: ProblemsTag[] = snapshot.problems_tags,
  allTags: Tag[] = snapshot.tags
) {
  const tagIds = links.filter((item) => item.problem_id === problem.problem_id).map((item) => item.tag_id);
  return allTags.filter((tag) => tagIds.includes(tag.tag_id));
}

export function problemForSubmission(snapshot: DatabaseSnapshot, submission: UserSubmission) {
  return snapshot.problems.find((problem) => problem.problem_id === submission.problem_id);
}

export function submissionsNeedingReview(snapshot: DatabaseSnapshot) {
  return snapshot.user_submission.filter((item) => item.status !== "Accepted");
}

export function getAdminMetrics(snapshot: DatabaseSnapshot): Metric[] {
  return [
    { label: "Students", value: String(snapshot.students.length), helper: "from students", tone: "blue" },
    { label: "Problems", value: String(snapshot.problems.length), helper: "from problems", tone: "green" },
    { label: "Lessons", value: String(snapshot.lessons.length), helper: "from lessons", tone: "amber" },
    { label: "Review", value: String(submissionsNeedingReview(snapshot).length), helper: "from user_submission", tone: "red" }
  ];
}

export function getParentMetrics(snapshot: DatabaseSnapshot): Metric[] {
  const accepted = snapshot.user_submission.filter((item) => item.status === "Accepted").length;

  return [
    { label: "Submissions", value: String(snapshot.user_submission.length), helper: "from user_submission", tone: "blue" },
    { label: "Accepted", value: String(accepted), helper: "status = Accepted", tone: "green" },
    { label: "Lessons", value: String(snapshot.lessons.length), helper: "from lessons", tone: "amber" },
    { label: "Review", value: String(submissionsNeedingReview(snapshot).length), helper: "non-accepted status", tone: "red" }
  ];
}
