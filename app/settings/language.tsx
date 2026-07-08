// app/settings/language.tsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";
export default function LanguageScreen() {
  const router = useRouter();
   const { i18n, t } = useTranslation(); 
  const LANGS = [
    { code: "en", label: "English" },
    { code: "my", label: "မြန်မာ" },
  ];
  const current = (i18n.resolvedLanguage || i18n.language || "en").startsWith("my") ? "my" : "en";
  

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="chevron-back" size={26} color="#333" />
        </Pressable>
        <Text style={styles.headerTitle}>{t("Language")}</Text>
        <View style={{ width: 26 }} />
      </View>

      {LANGS.map((l) => (
        <Pressable
          key={l.code}
          style={styles.row}
          onPress={() => i18n.changeLanguage(l.code)}
          accessibilityRole="button"
          accessibilityState={{ selected: current === l.code }}
        >
          <Text style={[styles.rowText, current === l.code && { fontWeight: "700" }]}>{l.label}</Text>
          {current === l.code ? (
            <Ionicons name="checkmark-circle" size={20} color="#395886" />
          ) : (
            <Ionicons name="ellipse-outline" size={18} color="#0f8160ff" />
          )}
        </Pressable>
      ))}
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
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e5e5e5",
  },
  rowText: { fontSize: 25, color: "#053b7cff" },
});
