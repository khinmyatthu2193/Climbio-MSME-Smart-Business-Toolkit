// app/index.tsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as Speech from "expo-speech";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  AccessibilityInfo,
  Animated,
  Button,
  Easing,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import ReminderAlertPopup from "../(tabs)/reminder-alert-popup";
import { useAccessibility } from "../../context/accessibility-context";
import { db } from "../../firebase/firebaseConfig";

// ISO2 -> flag emoji
const flagEmojiFromISO = (code?: string | null) => {
  if (!code || code.length !== 2) return "";
  const A = 0x1f1e6;
  const up = code.toUpperCase();
  return String.fromCodePoint(
    A + (up.charCodeAt(0) - 65),
    A + (up.charCodeAt(1) - 65)
  );
};

export default function HomeScreen() {
  const router = useRouter();
  const { highContrast, largeText, voiceFeedback } = useAccessibility();
  const { t } = useTranslation();

  const [firstName, setFirstName] = useState("Khin");
  const [photoURL, setPhotoURL] = useState<string | null>(null);

  // Data coming from /users/{uid}/profile/{uid}
  const [businessName, setBusinessName] = useState<string | null>(null);
  const [countryCode, setCountryCode] = useState<string | null>(null);

  useEffect(() => {
    const auth = getAuth();
    let unsubDoc: undefined | (() => void);

    const unsubAuth = onAuthStateChanged(auth, (u) => {
      if (unsubDoc) {
        unsubDoc();
        unsubDoc = undefined;
      }

      // from Auth
      setFirstName(u?.displayName?.split(" ")[0] ?? "Khin");
      setPhotoURL(u?.photoURL ?? null);

      // from Firestore /users/{uid}/profile/{uid}
      if (u?.uid) {
        const profileRef = doc(db, "users", u.uid, "profile", u.uid);
        unsubDoc = onSnapshot(
          profileRef,
          (snap) => {
            const d = snap.data() as any;
            if (!d) return;

            // accept both camelCase and "business name" (legacy) field
            const bn = d.businessName ?? d["business name"] ?? null;
            const cc =
              d.countryCode ??
              d["countryCode"] ??
              null; // ensure two-letter like "MM"

            if (bn !== undefined) setBusinessName(bn || null);
            if (cc !== undefined) setCountryCode(cc || null);

            // prefer Firestore photoURL if present
            if (d.photoURL) setPhotoURL(d.photoURL);
          },
          (err) => {
            console.log("User profile listener error:", err);
          }
        );
      }
    });

    return () => {
      if (unsubDoc) unsubDoc();
      unsubAuth();
    };
  }, []);

  const announce = async (msg: string) => {
    try {
      const sr = await AccessibilityInfo.isScreenReaderEnabled();
      if (voiceFeedback) {
        if (sr) AccessibilityInfo.announceForAccessibility(msg);
        else Speech.speak(msg);
      }
    } catch {}
  };

  const handleLogout = async () => {
    try {
      await announce("Logging out");
      await signOut(getAuth());
    } catch (error) {
      console.log("Logout failed", error);
    }
  };

  const handlePress = async (title: string, action: () => void) => {
    try {
      await announce(`Opening ${title}`);
      action();
    } catch {
      action();
    }
  };

  const greetingName = businessName || firstName;
  const flag = flagEmojiFromISO(countryCode);

  return (
    <View style={[styles.screen, highContrast && { backgroundColor: "#000" }]}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <ReminderAlertPopup />

        {/* Header */}
        <View style={styles.headerRow}>
          {photoURL ? (
            <Image
              source={{ uri: photoURL }}
              accessibilityLabel="Profile photo"
              style={[styles.avatar, highContrast && { borderColor: "#FFD700" }]}
            />
          ) : (
            <Ionicons name="person-circle-outline" size={42} color="#94a3b8" />
          )}

          <View style={styles.greetingWrap}>
            <Text
              style={[
                styles.greetingTitle,
                largeText && { fontSize: 22 },
                highContrast && { color: "#fff" },
              ]}
              accessibilityLabel={
                voiceFeedback
                  ? `Hi, ${greetingName}${flag ? " " + flag : ""}. Let's grow with us!`
                  : undefined
              }
            >
              {t("Hi, {{name}}", { name: greetingName })} {flag}
            </Text>
            <Text style={[styles.greetingSubtitle, highContrast && { color: "#ddd" }]}>
              {t("Let's grow with us!")}
            </Text>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => handlePress("notifications", () => router.push("/reminder-notification"))}
              accessible
              accessibilityRole="button"
              accessibilityLabel="Notifications"
            >
              <Ionicons
                name="notifications-outline"
                size={22}
                color={highContrast ? "#FFD700" : "#395886"}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => handlePress("settings", () => router.push("../settings"))}
              accessible
              accessibilityRole="button"
              accessibilityLabel="Settings"
            >
              <Ionicons name="settings-outline" size={22} color={highContrast ? "#FFD700" : "#395886"} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Menu Grid */}
        <View className="grid" style={styles.grid}>
          <MenuCard title={t("Smart Inbox")}  image={require("../../assets/images/inbox.png")}        onPress={() => router.push("/smart-inbox")} />
          <MenuCard title={t("Mini Catalog")} image={require("../../assets/images/catalog.png")}      onPress={() => router.push("../minicatalog")} />
          <MenuCard title={t("Reminders")}    image={require("../../assets/images/reminder.png")}     onPress={() => router.push("/reminder-notification")} />
          <MenuCard title={t("Link-In-Bio")}  image={require("../../assets/images/linkinbio.png")}    onPress={() => router.push("/linkinbio")} />
          <MenuCard title={t("Note")}         image={require("../../assets/images/note.png")}         onPress={() => router.push("/(tabs)/note/note-list")} />
          <MenuCard title={t("Calculator")}   image={require("../../assets/images/calculator.png")}   onPress={() => router.push("/(tabs)/calculator")} />
          <MenuCard title={t("Customer List")}image={require("../../assets/images/customer-list.png")}onPress={() => router.push("/(tabs)/customer-list")} />
          <MenuCard title={t("Calendar")}     image={require("../../assets/images/calendarIndex.png")}onPress={() => router.push("/(tabs)/calendar")} />
          <MenuCard title={t("Currency")}     image={require("../../assets/images/currency.png")}     onPress={() => router.push("/(tabs)/currency")} />
          <MenuCard
            title="Voucher"
            image={require("../../assets/images/voucher.jpg")}
            onPress={() => router.push("/(tabs)/voucher")}
          />
          <MenuCard
            title="Profit Report"
            image={require("../../assets/images/profitReport.jpg")}
            onPress={() => router.push("/(tabs)/profit-report")}
          />
          <MenuCard
            title="Flyer Generator"
            image={require("../../assets/images/flyer.png")}
            onPress={() => router.push("/(tabs)/FlyerGenerator")}
          />
        </View>

        <View style={{ marginTop: 20, marginBottom: 40 }}>
          <Button
            title={t("Log out")}
            color={highContrast ? "#FFD700" : "#be1010"}
            onPress={handleLogout}
            accessibilityLabel={voiceFeedback ? "Logout from the app" : undefined}
          />
        </View>
      </ScrollView>
    </View>
  );
}

function MenuCard({
  title,
  image,
  onPress,
}: {
  title: string;
  image: any;
  onPress: () => void;
}) {
  const animatedBorder = useRef(new Animated.Value(0)).current;
  const { highContrast, largeText, voiceFeedback } = useAccessibility();

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animatedBorder, { toValue: 1, duration: 1000, easing: Easing.linear, useNativeDriver: false }),
        Animated.timing(animatedBorder, { toValue: 0, duration: 100, easing: Easing.linear, useNativeDriver: false }),
      ])
    ).start();
  }, []);

  const borderColor = animatedBorder.interpolate({
    inputRange: [0, 1],
    outputRange: highContrast ? ["#fff", "#FFD700"] : ["#be1010ff", "#32a408ff"],
  });

  const handlePressCard = async () => {
    try {
      const sr = await AccessibilityInfo.isScreenReaderEnabled();
      if (voiceFeedback) {
        if (sr) AccessibilityInfo.announceForAccessibility(`Opening ${title}`);
        else Speech.speak(`Opening ${title}`);
      }
      onPress();
    } catch {
      onPress();
    }
  };

  return (
    <Animated.View style={[styles.card, { borderColor, borderWidth: 2 }]}>
      <TouchableOpacity
        accessible
        accessibilityRole="button"
        accessibilityLabel={title}
        style={{ alignItems: "center" }}
        onPress={handlePressCard}
      >
        <Image source={image} style={styles.cardImage} />
        <Text style={[styles.cardText, largeText && { fontSize: 18 }, highContrast && { color: "#fff" }]}>{title}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f2f7fb" },
  container: { paddingTop: 50, paddingHorizontal: 25, paddingBottom: 40 },
  headerRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 20 },
  avatar: { width: 45, height: 45, borderRadius: 21, borderWidth: 2, borderColor: "#fff" },
  greetingWrap: { flex: 1, marginLeft: 12 },
  greetingTitle: { fontSize: 20, fontWeight: "800", color: "#1b2b42" },
  greetingSubtitle: { marginTop: 2, fontSize: 18, color: "#6b7a90" },
  headerActions: { flexDirection: "row", alignItems: "center", fontSize: 15 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  card: { width: "48%", backgroundColor: "#fff", borderRadius: 12, padding: 20, alignItems: "center", marginBottom: 20 },
  cardImage: { width: 80, height: 80, marginBottom: 10, resizeMode: "contain" },
  cardText: { fontSize: 14, fontWeight: "600", color: "#333", marginTop: 2, textAlign: "center" },
  title: { fontSize: 26, fontWeight: "bold", color: "#395886" },
  iconButton: { padding: 6, right: 10 },
  accessibilityImage: { width: 30, height: 30, resizeMode: "contain", tintColor: "#395886" },
});
