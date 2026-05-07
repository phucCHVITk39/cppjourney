import { clearSession } from "../../shared/store/authStore";

export async function logout() {
  await clearSession();
}
