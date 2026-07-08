import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import * as Speech from "expo-speech";
import { fetchSignInMethodsForEmail, sendPasswordResetEmail } from "firebase/auth";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AccessibilityInfo,
  ActivityIndicator,
  Alert,
  Animated,
  Easing,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAccessibility } from "../../context/accessibility-context";
import { auth } from "../../firebase/firebaseConfig";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPassword() {
  const router = useRouter();
  const { highContrast, largeText, voiceFeedback } = useAccessibility();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);

  // animated floaters
  const blob1 = useRef(new Animated.Value(0)).current;
  const blob2 = useRef(new Animated.Value(0)).current;

  // entrance animations
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.9)).current;
  const cardOpacity = useRef(new Animated.Value(0)).current;
  const cardTranslateY = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    const loop = (v: Animated.Value, delay = 0) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(v, { toValue: 1, duration: 4500, easing: Easing.inOut(Easing.quad), useNativeDriver: true, delay }),
          Animated.timing(v, { toValue: 0, duration: 4500, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        ])
      ).start();
    loop(blob1);
    loop(blob2, 1200);

    Animated.sequence([
      Animated.parallel([
        Animated.timing(logoOpacity, { toValue: 1, duration: 500, easing: Easing.out(Easing.ease), useNativeDriver: true }),
        Animated.spring(logoScale, { toValue: 1, friction: 6, tension: 70, useNativeDriver: true }),
      ]),
      Animated.delay(120),
      Animated.parallel([
        Animated.timing(cardOpacity, { toValue: 1, duration: 800, easing: Easing.out(Easing.ease), useNativeDriver: true }),
        Animated.spring(cardTranslateY, { toValue: 0, friction: 6, tension: 60, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);

  const blob1Style = useMemo(
    () => ({
      transform: [
        { translateY: blob1.interpolate({ inputRange: [0, 1], outputRange: [0, -18] }) },
        { translateX: blob1.interpolate({ inputRange: [0, 1], outputRange: [0, 14] }) },
        { scale: blob1.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] }) },
      ],
    }),
    [blob1]
  );

  const blob2Style = useMemo(
    () => ({
      transform: [
        { translateY: blob2.interpolate({ inputRange: [0, 1], outputRange: [0, 20] }) },
        { translateX: blob2.interpolate({ inputRange: [0, 1], outputRange: [0, -16] }) },
        { scale: blob2.interpolate({ inputRange: [0, 1], outputRange: [1, 1.05] }) },
      ],
    }),
    [blob2]
  );

  const announce = async (message: string) => {
    const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();
    if (voiceFeedback) {
      if (isScreenReaderEnabled) {
        AccessibilityInfo.announceForAccessibility(message);
      } else {
        Speech.speak(message);
      }
    }
  };

  const onSend = async () => {
    setErr("");
    setSent(false);

    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail) {
      const msg = "Please enter your email.";
      setErr(msg);
      announce(msg);
      return;
    }
    if (!emailRegex.test(trimmedEmail)) {
      const msg = "Please enter a valid email address.";
      setErr(msg);
      announce(msg);
      Alert.alert("Invalid email", msg);
      return;
    }

    try {
      setLoading(true);

      // 🔒 Check if the email exists (has sign-in methods) before sending reset email
      const methods = await fetchSignInMethodsForEmail(auth, trimmedEmail);
      if (!methods || methods.length === 0) {
        const msg = "No account found with that email.";
        setErr(msg);
        announce(msg);
        Alert.alert("Email not found", msg);
        return;
      }

      await sendPasswordResetEmail(auth, trimmedEmail);
      setSent(true);
      announce("Reset link sent. Please check your inbox.");
    } catch (e: any) {
      // Friendly message for common errors
      let errorMsg = e?.message ?? "Could not send reset email.";
      if (e?.code === "auth/too-many-requests") {
        errorMsg = "Too many attempts. Please try again later.";
      } else if (e?.code === "auth/network-request-failed") {
        errorMsg = "Network error. Please check your connection and try again.";
      }
      setErr(errorMsg);
      announce(errorMsg);
      Alert.alert("Unable to send", errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={highContrast ? ["#000", "#000"] : ["#eaf5ff", "#ffffff"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.screen}
    >
      {/* background circles */}
      {!highContrast && (
        <>
          <LinearGradient colors={["#d7ebff", "#edf6ff"]} style={[styles.circle, styles.circleTop]} />
          <LinearGradient colors={["#eaf2ff", "#dbeafe"]} style={[styles.circle, styles.circleBottom]} />
        </>
      )}

      {/* subtle floaters */}
      {!highContrast && (
        <>
          <Animated.View style={[styles.blob, styles.blobA, blob1Style]} />
          <Animated.View style={[styles.blob, styles.blobB, blob2Style]} />
        </>
      )}

      {/* Logo */}
      <Animated.Image
        source={require("../../assets/images/climbio-icon1.png")}
        style={[styles.logo, { opacity: logoOpacity, transform: [{ scale: logoScale }] }, highContrast && { tintColor: "#FFD700" }]}
        accessibilityLabel="Climbio Logo"
      />
      <Text
        style={[styles.brand, largeText && { fontSize: 22 }, highContrast && { color: "#FFD700" }]}
        accessibilityLabel={voiceFeedback ? "Reset your Climbio password" : undefined}
      >
        Reset your Climbio password
      </Text>

      {/* Card */}
      <Animated.View
        style={[
          styles.card,
          { opacity: cardOpacity, transform: [{ translateY: cardTranslateY }] },
          highContrast && { backgroundColor: "#111", borderColor: "#FFD700" },
        ]}
      >
        <Text
          style={[styles.title, largeText && { fontSize: 28 }, highContrast && { color: "#fff" }]}
          accessibilityRole="header"
        >
          Forgot Password?
        </Text>
        <Text style={[styles.subtitle, largeText && { fontSize: 18 }, highContrast && { color: "#ccc" }]}>
          Enter your email and we’ll send you a reset link.
        </Text>

        <View style={[styles.inputWrap, highContrast && { borderColor: "#FFD700", backgroundColor: "#222" }]}>
          <Ionicons name="mail-outline" size={18} color={highContrast ? "#FFD700" : "#64748b"} style={styles.leftIcon} />
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            placeholderTextColor={highContrast ? "#FFD700" : "#94a3b8"}
            autoCapitalize="none"
            keyboardType="email-address"
            style={[styles.input, largeText && { fontSize: 18 }, highContrast && { color: "#fff" }]}
            accessible={true}
            accessibilityLabel="Email input field"
          />
        </View>

        {!!err && <Text style={[styles.error, highContrast && { color: "#FFD700" }]}>{err}</Text>}
        {sent && (
          <Text style={[styles.success, highContrast && { color: "#FFD700" }]}>
            Reset link sent. Please check your inbox.
          </Text>
        )}

        <TouchableOpacity
          style={styles.cta}
          onPress={onSend}
          disabled={loading}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Send reset link"
        >
          <LinearGradient
            colors={highContrast ? ["#FFD700", "#FFD700"] : ["#60a5fa", "#3b82f6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.ctaGrad}
          >
            {loading ? (
              <ActivityIndicator color={highContrast ? "#000" : "#fff"} />
            ) : (
              <Text style={[styles.ctaText, highContrast && { color: "#000" }]}>SEND RESET LINK</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.linksRow}>
          <TouchableOpacity
            onPress={() => router.replace("/auth/login")}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Back to login"
          >
            <Text style={[styles.link, highContrast && { color: "#FFD700" }]}>Back to Login</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.replace("/auth/register")}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Create account"
          >
            <Text style={[styles.link, highContrast && { color: "#FFD700" }]}>Create account</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: "center", justifyContent: "flex-start", paddingTop: 80 },
  circle: { position: "absolute", width: 320, height: 320, borderRadius: 160, opacity: 0.65 },
  circleTop: { top: -100, right: -60 },
  circleBottom: { bottom: -120, left: -80 },
  blob: { position: "absolute", width: 220, height: 220, borderRadius: 110, opacity: 0.08, backgroundColor: "#60a5fa" },
  blobA: { top: 60, left: -50 },
  blobB: { bottom: 40, right: -40 },
  logo: { width: 150, height: 150, resizeMode: "contain", alignSelf: "center" },
  brand: { fontSize: 18, fontWeight: "700", color: "#0f172a", textAlign: "center", marginTop: 8, marginBottom: 6 },
  card: {
    width: "88%",
    padding: 22,
    marginTop: 20,
    borderRadius: 22,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 10,
    elevation: 3,
  },
  title: { fontSize: 24, fontWeight: "800", color: "#0f172a", textAlign: "left" },
  subtitle: { fontSize: 14, color: "#475569", textAlign: "left", marginTop: 6, marginBottom: 14 },
  inputWrap: {
    marginVertical: 8,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: "#dbeafe",
    backgroundColor: "#f8fbff",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    height: 52,
  },
  leftIcon: { marginRight: 8 },
  input: { flex: 1, color: "#0f172a", fontSize: 15 },
  error: { color: "#dc2626", textAlign: "center", marginTop: 8 },
  success: { color: "#16a34a", textAlign: "center", marginTop: 8, fontWeight: "700" },
  cta: { marginTop: 14, borderRadius: 9999, overflow: "hidden" },
  ctaGrad: { paddingVertical: 14, alignItems: "center" },
  ctaText: { color: "#fff", fontSize: 15, fontWeight: "800", letterSpacing: 0.3 },
  linksRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 16 },
  link: { color: "#2563eb", fontWeight: "700" },
});
