import { ReactNode } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header, colors } from "../components/ui";

export function PortalLayout({
  title,
  eyebrow,
  right,
  menu,
  children,
  footer
}: {
  title: string;
  eyebrow?: string;
  right?: ReactNode;
  menu?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <SafeAreaView style={layoutStyles.safe}>
      <Header title={title} eyebrow={eyebrow} right={right} />
      {menu}
      <ScrollView contentContainerStyle={layoutStyles.content} showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
      {footer ? <View style={layoutStyles.footer}>{footer}</View> : null}
    </SafeAreaView>
  );
}

const layoutStyles = StyleSheet.create({
  safe: {
    backgroundColor: colors.bg,
    flex: 1
  },
  content: {
    gap: 18,
    padding: 16,
    paddingBottom: 92
  },
  footer: {
    backgroundColor: colors.panel,
    borderTopColor: colors.line,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12
  }
});
