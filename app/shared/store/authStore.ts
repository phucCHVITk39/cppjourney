import * as SecureStore from "expo-secure-store";
import { Role, Session } from "../types";

const SESSION_KEY = "learning-progress-session";
let memorySession: Session | null = null;

export async function loadSession(): Promise<Session | null> {
  try {
    const raw = await SecureStore.getItemAsync(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : memorySession;
  } catch {
    return memorySession;
  }
}

export async function saveSession(session: Session) {
  memorySession = session;
  try {
    await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
  } catch {
    return;
  }
}

export async function clearSession() {
  memorySession = null;
  try {
    await SecureStore.deleteItemAsync(SESSION_KEY);
  } catch {
    return;
  }
}

export async function loginDemo(email: string, role: Role): Promise<Session> {
  return {
    token: `demo-${role}-${Date.now()}`,
    profileId: role === "admin" ? "profile-teacher-1" : "profile-parent-1",
    email,
    role,
    userName: role === "admin" ? "Teacher Admin" : "Parent Viewer",
    organizationId: "org-1"
  };
}
