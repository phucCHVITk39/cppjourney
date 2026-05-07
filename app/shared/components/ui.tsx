import { ReactNode } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  ViewStyle
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Metric } from "../types";

export const colors = {
  bg: "#f5f7fb",
  bgRaised: "#eef3f7",
  panel: "#ffffff",
  panelSoft: "#f1f5f9",
  ink: "#111827",
  muted: "#667085",
  subtle: "#94a3b8",
  line: "#d9e1ec",
  blue: "#2563eb",
  green: "#16835c",
  amber: "#b7791f",
  red: "#c2410c",
  inkTone: "#334155",
  primary: "#0f6275",
  primaryDark: "#0b4554"
};

const toneColor: Record<Metric["tone"], string> = {
  blue: colors.blue,
  green: colors.green,
  amber: colors.amber,
  red: colors.red,
  ink: colors.inkTone
};

export function Header({
  title,
  eyebrow,
  right
}: {
  title: string;
  eyebrow?: string;
  right?: ReactNode;
}) {
  return (
    <View style={styles.header}>
      <View style={styles.appMark}>
        <Ionicons name="analytics-outline" size={19} color="#ffffff" />
      </View>
      <View style={styles.headerCopy}>
        {eyebrow ? <Text style={styles.eyebrow} numberOfLines={1}>{eyebrow}</Text> : null}
        <Text style={styles.headerTitle} numberOfLines={1}>{title}</Text>
      </View>
      {right ? <View style={styles.headerRight}>{right}</View> : null}
    </View>
  );
}

export function IconButton({
  icon,
  label,
  onPress,
  active
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  active?: boolean;
}) {
  return (
    <Pressable
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.iconButton, active && styles.iconButtonActive, pressed && styles.pressed]}
    >
      <Ionicons name={icon} size={22} color={active ? "#fff" : colors.primary} />
    </Pressable>
  );
}

export function Section({ title, action, children }: { title: string; action?: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHead}>
        <Text style={styles.sectionTitle} numberOfLines={1}>{title}</Text>
        {action ? <Text style={styles.actionText} numberOfLines={1}>{action}</Text> : null}
      </View>
      {children}
    </View>
  );
}

export function Panel({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  return <View style={[styles.panel, style]}>{children}</View>;
}

export function MetricGrid({ metrics }: { metrics: Metric[] }) {
  return (
    <View style={styles.metricGrid}>
      {metrics.map((metric) => (
        <View key={metric.label} style={styles.metricCard}>
          <View style={styles.metricTop}>
            <View style={[styles.metricIcon, { backgroundColor: `${toneColor[metric.tone]}16` }]}>
              <Ionicons name={metricIcon(metric.tone)} size={16} color={toneColor[metric.tone]} />
            </View>
            <Text style={styles.metricLabel} numberOfLines={1}>{metric.label}</Text>
          </View>
          <Text style={styles.metricValue} numberOfLines={1}>{metric.value}</Text>
          <Text style={styles.metricHelper} numberOfLines={2}>{metric.helper}</Text>
        </View>
      ))}
    </View>
  );
}

function metricIcon(tone: Metric["tone"]): keyof typeof Ionicons.glyphMap {
  if (tone === "green") return "trending-up-outline";
  if (tone === "amber") return "time-outline";
  if (tone === "red") return "alert-circle-outline";
  if (tone === "blue") return "stats-chart-outline";
  return "ellipse-outline";
}

export function RowItem({
  title,
  subtitle,
  meta,
  tone = "ink",
  icon = "ellipse-outline"
}: {
  title: string;
  subtitle: string;
  meta?: string;
  tone?: Metric["tone"];
  icon?: keyof typeof Ionicons.glyphMap;
}) {
  return (
    <View style={styles.row}>
      <View style={[styles.rowIcon, { backgroundColor: `${toneColor[tone]}14` }]}>
        <Ionicons name={icon} size={18} color={toneColor[tone]} />
      </View>
      <View style={styles.rowCopy}>
        <Text style={styles.rowTitle} numberOfLines={1}>{title}</Text>
        <Text style={styles.rowSub} numberOfLines={2}>{subtitle}</Text>
      </View>
      {meta ? <Badge label={meta} tone={tone} /> : null}
    </View>
  );
}

export function Badge({ label, tone = "ink" }: { label: string; tone?: Metric["tone"] }) {
  return (
    <View style={[styles.badge, { borderColor: `${toneColor[tone]}3a`, backgroundColor: `${toneColor[tone]}10` }]}>
      <Text style={[styles.badgeText, { color: toneColor[tone] }]} numberOfLines={1}>{label}</Text>
    </View>
  );
}

export function Button({
  label,
  icon,
  variant = "primary",
  onPress,
  style
}: {
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
  variant?: "primary" | "secondary" | "ghost";
  onPress?: () => void;
  style?: ViewStyle;
}) {
  const color = variant === "primary" ? "#fff" : colors.primary;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        variant === "secondary" && styles.buttonSecondary,
        variant === "ghost" && styles.buttonGhost,
        pressed && styles.pressed,
        style
      ]}
    >
      {icon ? <Ionicons name={icon} size={18} color={color} /> : null}
      <Text
        style={[
          styles.buttonText,
          variant === "secondary" && styles.buttonTextSecondary,
          variant === "ghost" && styles.buttonTextSecondary
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel} numberOfLines={1}>{label}</Text>
      <TextInput
        autoCapitalize="none"
        placeholder={placeholder}
        placeholderTextColor="#98a2b3"
        secureTextEntry={secureTextEntry}
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}

export function MobileMenu<T extends string>({
  items,
  active,
  onChange,
  onLogout,
  logoutLabel = "Logout"
}: {
  items: Array<{ key: T; label: string; icon: keyof typeof Ionicons.glyphMap }>;
  active: T;
  onChange: (key: T) => void;
  onLogout: () => void;
  logoutLabel?: string;
}) {
  return (
    <View style={styles.menuShell}>
      <View style={styles.menuGrid}>
        {items.map((item) => {
          const selected = active === item.key;
          return (
            <Pressable
              key={item.key}
              style={({ pressed }) => [styles.menuItem, selected && styles.menuItemActive, pressed && styles.pressed]}
              onPress={() => onChange(item.key)}
            >
              <View style={[styles.menuIcon, selected && styles.menuIconActive]}>
                <Ionicons name={item.icon} size={18} color={selected ? "#fff" : colors.primary} />
              </View>
              <Text style={[styles.menuText, selected && styles.menuTextActive]} numberOfLines={1}>{item.label}</Text>
              {selected ? <Ionicons name="checkmark-outline" size={18} color={colors.primary} /> : null}
            </Pressable>
          );
        })}
        <Pressable style={({ pressed }) => [styles.menuItem, pressed && styles.pressed]} onPress={onLogout}>
          <View style={styles.menuIcon}>
            <Ionicons name="log-out-outline" size={18} color={colors.red} />
          </View>
          <Text style={[styles.menuText, { color: colors.red }]} numberOfLines={1}>{logoutLabel}</Text>
        </Pressable>
      </View>
    </View>
  );
}

export function ProgressBar({ value, tone = "green" }: { value: number; tone?: Metric["tone"] }) {
  return (
    <View style={styles.progressTrack}>
      <View style={[styles.progressFill, { width: `${Math.max(0, Math.min(value, 100))}%`, backgroundColor: toneColor[tone] }]} />
    </View>
  );
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <Panel style={styles.empty}>
      <Ionicons name="file-tray-outline" size={26} color={colors.muted} />
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyBody}>{body}</Text>
    </Panel>
  );
}

export const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    backgroundColor: colors.panel,
    borderBottomColor: colors.line,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12
  },
  appMark: {
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: 12,
    height: 42,
    justifyContent: "center",
    width: 42
  },
  headerCopy: {
    flex: 1,
    minWidth: 0
  },
  headerRight: {
    maxWidth: 54
  },
  iconButton: {
    alignItems: "center",
    backgroundColor: colors.bgRaised,
    borderColor: colors.line,
    borderRadius: 12,
    borderWidth: 1,
    height: 44,
    justifyContent: "center",
    width: 44
  },
  iconButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0,
    textTransform: "uppercase"
  },
  headerTitle: {
    color: colors.ink,
    fontSize: 22,
    fontWeight: "900",
    marginTop: 2
  },
  section: {
    gap: 10
  },
  sectionHead: {
    alignItems: "center",
    flexDirection: "row",
    gap: 12,
    justifyContent: "space-between"
  },
  sectionTitle: {
    color: colors.ink,
    flex: 1,
    fontSize: 16,
    fontWeight: "900"
  },
  actionText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "800",
    maxWidth: 128
  },
  panel: {
    backgroundColor: colors.panel,
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    gap: 12,
    padding: 14,
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 2
  },
  metricGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10
  },
  metricCard: {
    backgroundColor: colors.panel,
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    flexBasis: "47%",
    flexGrow: 1,
    gap: 9,
    minHeight: 124,
    padding: 14,
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2
  },
  metricTop: {
    alignItems: "center",
    flexDirection: "row",
    gap: 8
  },
  metricIcon: {
    alignItems: "center",
    borderRadius: 9,
    height: 30,
    justifyContent: "center",
    width: 30
  },
  metricValue: {
    color: colors.ink,
    fontSize: 28,
    fontWeight: "900"
  },
  metricLabel: {
    color: colors.ink,
    flex: 1,
    fontSize: 12,
    fontWeight: "800"
  },
  metricHelper: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 17
  },
  row: {
    alignItems: "center",
    backgroundColor: colors.panel,
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    gap: 12,
    minHeight: 78,
    padding: 12,
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 1
  },
  rowIcon: {
    alignItems: "center",
    borderRadius: 8,
    height: 42,
    justifyContent: "center",
    width: 42
  },
  rowCopy: {
    flex: 1,
    gap: 3,
    minWidth: 0
  },
  rowTitle: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: "800"
  },
  rowSub: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 17
  },
  badge: {
    borderRadius: 999,
    borderWidth: 1,
    maxWidth: 96,
    paddingHorizontal: 9,
    paddingVertical: 5
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "900"
  },
  button: {
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: 8,
    flexDirection: "row",
    gap: 8,
    justifyContent: "center",
    minHeight: 46,
    paddingHorizontal: 14
  },
  buttonSecondary: {
    backgroundColor: colors.panel,
    borderColor: colors.line,
    borderWidth: 1
  },
  buttonGhost: {
    backgroundColor: "transparent",
    minHeight: 42
  },
  buttonText: {
    color: "#fff",
    flexShrink: 1,
    fontSize: 14,
    fontWeight: "900"
  },
  buttonTextSecondary: {
    color: colors.primary
  },
  pressed: {
    opacity: 0.78
  },
  field: {
    gap: 7
  },
  fieldLabel: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: "900"
  },
  input: {
    backgroundColor: colors.panelSoft,
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.ink,
    fontSize: 15,
    minHeight: 48,
    paddingHorizontal: 12
  },
  menuShell: {
    backgroundColor: colors.panel,
    borderBottomColor: colors.line,
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    paddingBottom: 12
  },
  menuGrid: {
    backgroundColor: colors.bg,
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    gap: 6,
    padding: 6
  },
  menuItem: {
    alignItems: "center",
    backgroundColor: colors.panel,
    borderRadius: 8,
    flexDirection: "row",
    gap: 10,
    minHeight: 48,
    paddingHorizontal: 10
  },
  menuItemActive: {
    backgroundColor: colors.panelSoft
  },
  menuIcon: {
    alignItems: "center",
    backgroundColor: `${colors.primary}12`,
    borderRadius: 8,
    height: 34,
    justifyContent: "center",
    width: 34
  },
  menuIconActive: {
    backgroundColor: colors.primary
  },
  menuText: {
    color: colors.ink,
    flex: 1,
    fontSize: 14,
    fontWeight: "900"
  },
  menuTextActive: {
    color: colors.primary
  },
  progressTrack: {
    backgroundColor: colors.bgRaised,
    borderRadius: 999,
    height: 10,
    overflow: "hidden"
  },
  progressFill: {
    borderRadius: 999,
    height: "100%"
  },
  empty: {
    alignItems: "center"
  },
  emptyTitle: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: "900"
  },
  emptyBody: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
    textAlign: "center"
  }
});
