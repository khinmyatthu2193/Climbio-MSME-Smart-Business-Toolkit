// app/settings/index.tsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as Speech from "expo-speech";
import { getAuth, signOut } from "firebase/auth";
import React from "react";
import { useTranslation } from "react-i18next";
import { AccessibilityInfo, Pressable, StyleSheet, Text, View } from "react-native";
import { useAccessibility } from "../../context/accessibility-context";

export default function SettingsScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const { highContrast, largeText, voiceFeedback } = useAccessibility();

  const announce = async (msg: string) => {
    try {
      const sr = await AccessibilityInfo.isScreenReaderEnabled();
      if (voiceFeedback) {
        if (sr) AccessibilityInfo.announceForAccessibility(msg);
        else Speech.speak(msg);
      }
    } catch {}
  };

  const items = [
    { key: "account",     label: t("Account", { defaultValue: "Account" }),     icon: "person-circle-outline",   onPress: () => router.push("../auth/profile-setup") },
 { key: "language",    label: t("Language", { defaultValue: "Language" }),            icon: "language-outline",        onPress: () => router.push("../settings/language") },
    { key: "help",        label: t("Help", { defaultValue: "Help" }),           icon: "help-circle-outline",     onPress: () => {} },
    { key: "accessibility",     label: t("Accessibility", { defaultValue: "Accessibility" }),icon:"accessibility-outline",   onPress: () => router.push("../(tabs)/accessibility-setting") },
    { key: "logout",      label: t("Log out", { defaultValue: "Logout" }),                icon: "log-out-outline",         onPress: async () => { await announce("Logging out"); await signOut(getAuth()); } },
  ];

  return (
    <View style={[styles.container, highContrast && { backgroundColor: "#a04040ff" }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="chevron-back" size={26} color={highContrast ? "#FFD700" : "#333"} />
        </Pressable>
        <Text style={[styles.headerTitle, largeText && { fontSize: 22 }, highContrast && { color: "#6d0c0cff" }]}>
          {t("Settings", { defaultValue: "Settings" })}
        </Text>
        <View style={{ width: 26 }} />
      </View>

      {/* List */}
      <View style={styles.list}>
        {items.map((it) => (
          <Pressable
            key={it.key}
            style={[styles.row, highContrast && { backgroundColor: "#7a1111ff" }]}
            onPress={async () => { await announce(`Opening ${it.label}`); it.onPress(); }}
            accessibilityRole="button"
            accessibilityLabel={it.label}
          >
            <View style={styles.rowLeft}>
              <Ionicons name={it.icon as any} size={27} color={highContrast ? "#FFD700" : "#0b81dbff"} />
              <Text style={[styles.rowText, largeText && { fontSize: 25 }, highContrast && { color: "#fff" }]}>{it.label}</Text>
            </View>
            <Ionicons name="chevron-forward" size={25} color={highContrast ? "#383002ff" : "#a21a1aff"} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 8,
  },
  headerTitle: { flex: 1, textAlign: "center", fontSize: 30, fontWeight: "700", color: "#053b7cff" },
  list: { marginTop: 40 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e5e5e5",
    backgroundColor: "#fff",
  },
  rowLeft: { flexDirection: "row", alignItems: "center", gap: 15 },
  rowText: { fontSize: 25, color: "#04277eff" },
});
