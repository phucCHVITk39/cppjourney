import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { AppRoot } from "./app/AppRoot";
import { SettingsProvider } from "./app/shared/store/settingsStore";

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SettingsProvider>
        <AppRoot />
      </SettingsProvider>
    </SafeAreaProvider>
  );
}
