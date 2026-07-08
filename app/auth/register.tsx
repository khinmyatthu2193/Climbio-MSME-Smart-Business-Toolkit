// import { Ionicons } from "@expo/vector-icons";
// import { LinearGradient } from "expo-linear-gradient";
// import React, { useEffect, useMemo, useRef, useState } from "react";
// import {
//   ActivityIndicator,
//   Animated,
//   Easing,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { useRouter } from "expo-router";

// import {
//   createUserWithEmailAndPassword,
//   updateProfile,
// } from "firebase/auth";
// import {
//   doc,
//   serverTimestamp,
//   setDoc,
// } from "firebase/firestore";
// import { auth, db } from "../../firebase/firebaseConfig";

// export default function Register() {
//   const router = useRouter();

//   // form
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirm, setConfirm] = useState("");
//   const [showPass, setShowPass] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [err, setErr] = useState("");

//   // background floaters (very subtle)
//   const blob1 = useRef(new Animated.Value(0)).current;
//   const blob2 = useRef(new Animated.Value(0)).current;

//   // micro-animations (logo + card)
//   const logoOpacity = useRef(new Animated.Value(0)).current;
//   const logoScale = useRef(new Animated.Value(0.9)).current;
//   const cardOpacity = useRef(new Animated.Value(0)).current;
//   const cardTranslateY = useRef(new Animated.Value(50)).current;

//   useEffect(() => {
//     // floating blobs
//     const loop = (val: Animated.Value, delay = 0) =>
//       Animated.loop(
//         Animated.sequence([
//           Animated.timing(val, {
//             toValue: 1,
//             duration: 4500,
//             easing: Easing.inOut(Easing.quad),
//             useNativeDriver: true,
//             delay,
//           }),
//           Animated.timing(val, {
//             toValue: 0,
//             duration: 4500,
//             easing: Easing.inOut(Easing.quad),
//             useNativeDriver: true,
//           }),
//         ])
//       ).start();
//     loop(blob1);
//     loop(blob2, 1200);

//     // entrance sequence
//     Animated.sequence([
//       Animated.parallel([
//         Animated.timing(logoOpacity, {
//           toValue: 1,
//           duration: 500,
//           easing: Easing.out(Easing.ease),
//           useNativeDriver: true,
//         }),
//         Animated.spring(logoScale, {
//           toValue: 1,
//           friction: 6,
//           tension: 70,
//           useNativeDriver: true,
//         }),
//       ]),
//       Animated.delay(120),
//       Animated.parallel([
//         Animated.timing(cardOpacity, {
//           toValue: 1,
//           duration: 800,
//           easing: Easing.out(Easing.ease),
//           useNativeDriver: true,
//         }),
//         Animated.spring(cardTranslateY, {
//           toValue: 0,
//           friction: 6,
//           tension: 60,
//           useNativeDriver: true,
//         }),
//       ]),
//     ]).start();
//   }, []);

//   const blob1Style = useMemo(
//     () => ({
//       transform: [
//         { translateY: blob1.interpolate({ inputRange: [0, 1], outputRange: [0, -18] }) },
//         { translateX: blob1.interpolate({ inputRange: [0, 1], outputRange: [0, 14] }) },
//         { scale: blob1.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] }) },
//       ],
//     }),
//     [blob1]
//   );

//   const blob2Style = useMemo(
//     () => ({
//       transform: [
//         { translateY: blob2.interpolate({ inputRange: [0, 1], outputRange: [0, 20] }) },
//         { translateX: blob2.interpolate({ inputRange: [0, 1], outputRange: [0, -16] }) },
//         { scale: blob2.interpolate({ inputRange: [0, 1], outputRange: [1, 1.05] }) },
//       ],
//     }),
//     [blob2]
//   );

//   const onRegister = async () => {
//     setErr("");

//     // basic validation
//     if (!name.trim()) return setErr("Please enter your name.");
//     if (!email.trim()) return setErr("Please enter your email.");
//     if (!password) return setErr("Please enter a password.");
//     if (password.length < 6) return setErr("Password must be at least 6 characters.");
//     if (password !== confirm) return setErr("Passwords do not match.");

//     try {
//       setLoading(true);
//       const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);

//       // Update display name on the auth profile
//       await updateProfile(cred.user, { displayName: name.trim() });

//       // Create Firestore user document
//       await setDoc(doc(db, "users", cred.user.uid), {
//         displayName: name.trim(),
//         email: cred.user.email,
//         createdAt: serverTimestamp(),
//         profileComplete: false,
//       });

//       // Proceed to profile setup
//       router.replace("/auth/profile-setup");
//     } catch (e: any) {
//       setErr(e?.message ?? "Registration failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <LinearGradient
//       colors={["#eaf5ff", "#ffffff"]} // airy white/blue like login
//       start={{ x: 0, y: 0 }}
//       end={{ x: 1, y: 1 }}
//       style={styles.screen}
//     >
//       {/* gradient bg circles */}
//       <LinearGradient
//         colors={["#d7ebff", "#edf6ff"]}
//         start={{ x: 0.2, y: 0 }}
//         end={{ x: 1, y: 1 }}
//         style={[styles.circle, styles.circleTop]}
//       />
//       <LinearGradient
//         colors={["#eaf2ff", "#dbeafe"]}
//         start={{ x: 0, y: 0 }}
//         end={{ x: 1, y: 1 }}
//         style={[styles.circle, styles.circleBottom]}
//       />

//       {/* subtle animated floaters */}
//       <Animated.View style={[styles.blob, styles.blobA, blob1Style]} />
//       <Animated.View style={[styles.blob, styles.blobB, blob2Style]} />

//       {/* logo */}
//       <Animated.Image
//         source={require("../../assets/images/climbio-icon1.png")}
//         style={[styles.logo, { opacity: logoOpacity, transform: [{ scale: logoScale }] }]}
//       />
//       {/* <Text style={styles.brand}>Create your Climbio account</Text> */}

//       {/* card */}
//       <Animated.View
//         style={[
//           styles.card,
//           { opacity: cardOpacity, transform: [{ translateY: cardTranslateY }] },
//         ]}
//       >
//         <Text style={styles.title}>Get Started 🚀</Text>
//         <Text style={styles.subtitle}>Create an account to continue</Text>

//         {/* Name */}
//         <View style={styles.inputWrap}>
//           <Ionicons name="person-outline" size={18} color="#64748b" style={styles.leftIcon} />
//           <TextInput
//             value={name}
//             onChangeText={setName}
//             placeholder="Full name"
//             placeholderTextColor="#94a3b8"
//             style={styles.input}
//           />
//         </View>

//         {/* Email */}
//         <View style={styles.inputWrap}>
//           <Ionicons name="mail-outline" size={18} color="#64748b" style={styles.leftIcon} />
//           <TextInput
//             value={email}
//             onChangeText={setEmail}
//             placeholder="Email"
//             placeholderTextColor="#94a3b8"
//             autoCapitalize="none"
//             keyboardType="email-address"
//             style={styles.input}
//           />
//         </View>

//         {/* Password */}
//         <View style={styles.inputWrap}>
//           <Ionicons name="lock-closed-outline" size={18} color="#64748b" style={styles.leftIcon} />
//           <TextInput
//             value={password}
//             onChangeText={setPassword}
//             placeholder="Password"
//             placeholderTextColor="#94a3b8"
//             secureTextEntry={!showPass}
//             style={styles.input}
//           />
//           <TouchableOpacity onPress={() => setShowPass((s) => !s)} style={styles.eye}>
//             <Ionicons name={showPass ? "eye-outline" : "eye-off-outline"} size={18} color="#64748b" />
//           </TouchableOpacity>
//         </View>

//         {/* Confirm Password */}
//         <View style={styles.inputWrap}>
//           <Ionicons name="shield-checkmark-outline" size={18} color="#64748b" style={styles.leftIcon} />
//           <TextInput
//             value={confirm}
//             onChangeText={setConfirm}
//             placeholder="Confirm password"
//             placeholderTextColor="#94a3b8"
//             secureTextEntry={!showConfirm}
//             style={styles.input}
//           />
//           <TouchableOpacity onPress={() => setShowConfirm((s) => !s)} style={styles.eye}>
//             <Ionicons name={showConfirm ? "eye-outline" : "eye-off-outline"} size={18} color="#64748b" />
//           </TouchableOpacity>
//         </View>

//         {!!err && <Text style={styles.error}>{err}</Text>}

//         {/* CTA */}
//         <TouchableOpacity style={styles.cta} onPress={onRegister} disabled={loading}>
//           <LinearGradient
//             colors={["#60a5fa", "#3b82f6"]}
//             start={{ x: 0, y: 0 }}
//             end={{ x: 1, y: 1 }}
//             style={styles.ctaGrad}
//           >
//             {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.ctaText}>CREATE ACCOUNT</Text>}
//           </LinearGradient>
//         </TouchableOpacity>

//         {/* links */}
//         <View style={styles.linksRow}>
//           <TouchableOpacity onPress={() => router.replace("/auth/login")}>
//             <Text style={styles.link}>Already have an account? Login</Text>
//           </TouchableOpacity>
//         </View>
//       </Animated.View>
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, alignItems: "center", justifyContent: "flex-start", paddingTop: 80 },

//   circle: {
//     position: "absolute",
//     width: 320,
//     height: 320,
//     borderRadius: 160,
//     opacity: 0.65,
//   },
//   circleTop: { top: -100, right: -60 },
//   circleBottom: { bottom: -120, left: -80 },

//   blob: {
//     position: "absolute",
//     width: 220,
//     height: 220,
//     borderRadius: 110,
//     opacity: 0.08,
//     backgroundColor: "#60a5fa",
//   },
//   blobA: { top: 60, left: -50 },
//   blobB: { bottom: 40, right: -40 },

//   logo: {
//     width: 130,
//     height: 130,
//     resizeMode: "contain",
//     alignSelf: "center",
//   },
//   brand: {
//     fontSize: 18,
//     fontWeight: "700",
//     color: "#0f172a",
//     textAlign: "center",
//     marginTop: 8,
//     marginBottom: 6,
//   },

//   card: {
//     width: "88%",
//     padding: 22,
//     marginTop: 20,
//     borderRadius: 22,
//     backgroundColor: "#ffffff",
//     borderWidth: 1,
//     borderColor: "#e2e8f0",
//     shadowColor: "#000",
//     shadowOpacity: 0.06,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 10,
//     elevation: 3,
//   },

//   title: { fontSize: 24, fontWeight: "800", color: "#0f172a", textAlign: "left" },
//   subtitle: { fontSize: 14, color: "#475569", textAlign: "left", marginTop: 6, marginBottom: 14 },

//   inputWrap: {
//     marginVertical: 8,
//     borderRadius: 9999,
//     borderWidth: 1,
//     borderColor: "#dbeafe",
//     backgroundColor: "#f8fbff",
//     flexDirection: "row",
//     alignItems: "center",
//     paddingHorizontal: 14,
//     height: 52,
//   },
//   leftIcon: { marginRight: 8 },
//   input: { flex: 1, color: "#0f172a", fontSize: 15 },
//   eye: { padding: 6 },

//   error: { color: "#dc2626", textAlign: "center", marginTop: 8 },

//   cta: { marginTop: 14, borderRadius: 9999, overflow: "hidden" },
//   ctaGrad: { paddingVertical: 14, alignItems: "center" },
//   ctaText: { color: "#fff", fontSize: 15, fontWeight: "800", letterSpacing: 0.3 },

//   linksRow: { marginTop: 16, alignItems: "center" },
//   link: { color: "#2563eb", fontWeight: "700" },
// });

// accessibility function
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import * as Speech from "expo-speech";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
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
import { auth, db } from "../../firebase/firebaseConfig";

// ✅ Simple helpers
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_POLICY_MSG =
  "Password must be 8–64 characters and include uppercase, lowercase, a number, and a symbol.";

const isStrongPassword = (p: string) =>
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()\-\_=+\[\]{};:'\",.<>\/?\\|`~]).{8,64}$/.test(p);

const mapAuthError = (code?: string) => {
  switch (code) {
    case "auth/email-already-in-use":
      return "That email is already registered.";
    case "auth/invalid-email":
      return "That email address is not valid.";
    case "auth/weak-password":
      return PASSWORD_POLICY_MSG;
    case "auth/network-request-failed":
      return "Network error. Please check your connection.";
    default:
      return "Registration failed. Please try again.";
  }
};

export default function Register() {
  const router = useRouter();
  const { highContrast, largeText, voiceFeedback } = useAccessibility();

  // form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  // animated values
  const blob1 = useRef(new Animated.Value(0)).current;
  const blob2 = useRef(new Animated.Value(0)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.9)).current;
  const cardOpacity = useRef(new Animated.Value(0)).current;
  const cardTranslateY = useRef(new Animated.Value(50)).current;

  // animations
  useEffect(() => {
    const loop = (val: Animated.Value, delay = 0) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(val, {
            toValue: 1,
            duration: 4500,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
            delay,
          }),
          Animated.timing(val, {
            toValue: 0,
            duration: 4500,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
        ])
      ).start();
    loop(blob1);
    loop(blob2, 1200);

    // entrance
    Animated.sequence([
      Animated.parallel([
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 500,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.spring(logoScale, {
          toValue: 1,
          friction: 6,
          tension: 70,
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(120),
      Animated.parallel([
        Animated.timing(cardOpacity, {
          toValue: 1,
          duration: 800,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.spring(cardTranslateY, {
          toValue: 0,
          friction: 6,
          tension: 60,
          useNativeDriver: true,
        }),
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

  // register
  const onRegister = async () => {
    setErr("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedName) {
      const msg = "Please enter your name.";
      setErr(msg);
      announce(msg);
      return;
    }
    if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
      const msg = "Please enter a valid email.";
      setErr(msg);
      announce(msg);
      Alert.alert("Invalid email", msg);
      return;
    }
    if (!password) {
      const msg = "Please enter a password.";
      setErr(msg);
      announce(msg);
      return;
    }
    if (!isStrongPassword(password)) {
      setErr(PASSWORD_POLICY_MSG);
      announce(PASSWORD_POLICY_MSG);
      Alert.alert("Invalid password", PASSWORD_POLICY_MSG);
      return;
    }
    if (password !== confirm) {
      const msg = "Passwords do not match.";
      setErr(msg);
      announce(msg);
      return;
    }

    try {
      setLoading(true);

      // Voice feedback (creating account)
      if (voiceFeedback) {
        const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();
        isScreenReaderEnabled
          ? AccessibilityInfo.announceForAccessibility("Creating account")
          : Speech.speak("Creating account");
      }

      const cred = await createUserWithEmailAndPassword(auth, trimmedEmail, password);
      await updateProfile(cred.user, { displayName: trimmedName });

      await setDoc(doc(db, "users", cred.user.uid), {
        displayName: trimmedName,
        email: cred.user.email,
        createdAt: serverTimestamp(),
        profileComplete: false,
      });

      if (voiceFeedback) {
        const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();
        isScreenReaderEnabled
          ? AccessibilityInfo.announceForAccessibility("Account created. Redirecting to profile setup")
          : Speech.speak("Account created. Redirecting to profile setup");
      }

      router.replace("/auth/profile-setup");
    } catch (e: any) {
      const msg = mapAuthError(e?.code);
      setErr(msg);
      announce(msg);
      Alert.alert("Registration failed", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={highContrast ? ["#000", "#000"] : ["#eaf5ff", "#ffffff"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.screen, highContrast && { backgroundColor: "#000" }]}
    >
      {/* animated floaters */}
      <Animated.View style={[styles.blob, styles.blobA, blob1Style]} />
      <Animated.View style={[styles.blob, styles.blobB, blob2Style]} />

      {/* logo (with tint on high contrast) */}
      <Animated.Image
        source={require("../../assets/images/climbio-icon1.png")}
        style={[
          styles.logo,
          { opacity: logoOpacity, transform: [{ scale: logoScale }] },
          highContrast && { tintColor: "#FFD700" },
        ]}
        accessible
        accessibilityLabel="Climbio app logo"
      />

      {/* card */}
      <Animated.View
        style={[
          styles.card,
          { opacity: cardOpacity, transform: [{ translateY: cardTranslateY }] },
          highContrast && { backgroundColor: "#111", borderColor: "#FFD700" },
        ]}
      >
        <Text
          style={[styles.title, largeText && { fontSize: 30 }, highContrast && { color: "#FFD700" }]}
          accessibilityLabel={voiceFeedback ? "Get started, create an account" : undefined}
        >
          Get Started 🚀
        </Text>

        <Text style={[styles.subtitle, largeText && { fontSize: 18 }, highContrast && { color: "#FFD700" }]}>
          Create an account to continue
        </Text>

        {/* Name */}
        <View style={styles.inputWrap}>
          <Ionicons name="person-outline" size={18} color={highContrast ? "#FFD700" : "#64748b"} style={styles.leftIcon} />
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Full name"
            placeholderTextColor="#94a3b8"
            style={[styles.input, largeText && { fontSize: 18 }, highContrast && { color: "#fff" }]}
            accessibilityLabel="Full name input"
          />
        </View>

        {/* Email */}
        <View style={styles.inputWrap}>
          <Ionicons name="mail-outline" size={18} color={highContrast ? "#FFD700" : "#64748b"} style={styles.leftIcon} />
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            placeholderTextColor="#94a3b8"
            autoCapitalize="none"
            keyboardType="email-address"
            style={[styles.input, largeText && { fontSize: 18 }, highContrast && { color: "#fff" }]}
            accessibilityLabel="Email input"
          />
        </View>

        {/* Password */}
        <View style={styles.inputWrap}>
          <Ionicons name="lock-closed-outline" size={18} color={highContrast ? "#FFD700" : "#64748b"} style={styles.leftIcon} />
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            placeholderTextColor="#94a3b8"
            secureTextEntry={!showPass}
            style={[styles.input, largeText && { fontSize: 18 }, highContrast && { color: "#fff" }]}
            accessibilityLabel="Password input"
          />
          <TouchableOpacity
            onPress={() => setShowPass((s) => !s)}
            style={styles.eye}
            accessibilityRole="button"
            accessibilityLabel="Toggle password visibility"
          >
            <Ionicons name={showPass ? "eye-outline" : "eye-off-outline"} size={18} color={highContrast ? "#FFD700" : "#64748b"} />
          </TouchableOpacity>
        </View>

        {/* Confirm Password */}
        <View style={styles.inputWrap}>
          <Ionicons
            name="shield-checkmark-outline"
            size={18}
            color={highContrast ? "#FFD700" : "#64748b"}
            style={styles.leftIcon}
          />
          <TextInput
            value={confirm}
            onChangeText={setConfirm}
            placeholder="Confirm password"
            placeholderTextColor="#94a3b8"
            secureTextEntry={!showConfirm}
            style={[styles.input, largeText && { fontSize: 18 }, highContrast && { color: "#fff" }]}
            accessibilityLabel="Confirm password input"
          />
          <TouchableOpacity
            onPress={() => setShowConfirm((s) => !s)}
            style={styles.eye}
            accessibilityRole="button"
            accessibilityLabel="Toggle confirm password visibility"
          >
            <Ionicons
              name={showConfirm ? "eye-outline" : "eye-off-outline"}
              size={18}
              color={highContrast ? "#FFD700" : "#64748b"}
            />
          </TouchableOpacity>
        </View>

        {/* error */}
        {!!err && (
          <Text
            style={[styles.error, largeText && { fontSize: 16 }, highContrast && { color: "#FFD700" }]}
            accessibilityLiveRegion="polite"
          >
            {err}
          </Text>
        )}

        {/* CTA */}
        <TouchableOpacity
          style={styles.cta}
          onPress={onRegister}
          disabled={loading}
          accessibilityRole="button"
          accessibilityLabel="Create account button"
        >
          <LinearGradient colors={["#60a5fa", "#3b82f6"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.ctaGrad}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={[styles.ctaText, largeText && { fontSize: 18 }, highContrast && { color: "#FFD700" }]}>
                CREATE ACCOUNT
              </Text>
            )}
          </LinearGradient>
        </TouchableOpacity>

        {/* links */}
        <View style={styles.linksRow}>
          <TouchableOpacity
            onPress={() => router.replace("/auth/login")}
            accessibilityRole="button"
            accessibilityLabel="Already have an account? Login"
          >
            <Text style={[styles.link, largeText && { fontSize: 16 }, highContrast && { color: "#FFD700" }]}>
              Already have an account? Login
            </Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: "center", justifyContent: "flex-start", paddingTop: 80 },

  blob: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    opacity: 0.08,
    backgroundColor: "#60a5fa",
  },
  blobA: { top: 60, left: -50 },
  blobB: { bottom: 40, right: -40 },

  logo: { width: 130, height: 130, resizeMode: "contain", alignSelf: "center" },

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

  title: { fontSize: 24, fontWeight: "800", color: "#0f172a" },
  subtitle: { fontSize: 14, color: "#475569", marginTop: 6, marginBottom: 14 },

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
  eye: { padding: 6 },

  error: { color: "#dc2626", textAlign: "center", marginTop: 8 },

  cta: { marginTop: 14, borderRadius: 9999, overflow: "hidden" },
  ctaGrad: { paddingVertical: 14, alignItems: "center" },
  ctaText: { color: "#fff", fontSize: 15, fontWeight: "800", letterSpacing: 0.3 },

  linksRow: { marginTop: 16, alignItems: "center" },
  link: { color: "#2563eb", fontWeight: "700" },
});
