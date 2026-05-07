import { supabase } from "./supabase";
import { DatabaseSnapshot } from "../types";
import { emptyDatabaseSnapshot } from "../data";

const tableNames: Array<keyof DatabaseSnapshot> = [
  "profiles",
  "member_organizations",
  "organizations",
  "dmojs",
  "teachers",
  "students",
  "lessons",
  "problems",
  "tags",
  "problems_tags",
  "lesson_problem",
  "user_submission"
];

export async function fetchDatabaseSnapshot(): Promise<DatabaseSnapshot> {
  const entries = await Promise.all(
    tableNames.map(async (tableName) => {
      const { data, error } = await supabase.from(tableName).select("*");
      if (error) {
        throw new Error(`${tableName}: ${error.message}`);
      }
      return [tableName, data ?? []] as const;
    })
  );

  return {
    ...emptyDatabaseSnapshot,
    ...Object.fromEntries(entries)
  } as DatabaseSnapshot;
}
