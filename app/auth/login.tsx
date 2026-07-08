// import { Ionicons } from "@expo/vector-icons";
// import { LinearGradient } from "expo-linear-gradient";
// import { signInWithEmailAndPassword } from "firebase/auth";
// import { router } from "expo-router";
// import React, { useEffect, useMemo, useRef, useState } from "react";
// import {
//     ActivityIndicator,
//     Animated,
//     Easing,
//     StyleSheet,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     View
// } from "react-native";
// import { auth } from "../../firebase/firebaseConfig";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [secure, setSecure] = useState(true);
//   const [loading, setLoading] = useState(false);
//   const [err, setErr] = useState("");

//   // blob floaters (kept, subtle)
//   const blob1 = useRef(new Animated.Value(0)).current;
//   const blob2 = useRef(new Animated.Value(0)).current;

//   // micro-animations
//   const logoOpacity = useRef(new Animated.Value(0)).current;
//   const logoScale = useRef(new Animated.Value(0.9)).current;
//   const cardOpacity = useRef(new Animated.Value(0)).current;
//   const cardTranslateY = useRef(new Animated.Value(50)).current;

//   useEffect(() => {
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

//     // sequence: logo then card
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

//   const onLogin = async () => {
//     setErr("");
//     if (!email || !password) {
//       setErr("Please enter email and password.");
//       return;
//     }
//     try {
//       setLoading(true);
//       await signInWithEmailAndPassword(auth, email.trim(), password);
//     } catch (e: any) {
//       setErr(e?.message ?? "Login failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <LinearGradient
//       colors={["#eaf5ff", "#ffffff"]} // soft airy bg
//       start={{ x: 0, y: 0 }}
//       end={{ x: 1, y: 1 }}
//       style={styles.screen}
//     >
//       {/* Gradient background circles */}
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

//       {/* (optional) subtle animated floaters */}
//       <Animated.View style={[styles.blob, styles.blobA, blob1Style]} />
//       <Animated.View style={[styles.blob, styles.blobB, blob2Style]} />

//       {/* Logo (fade + pop) */}
//       <Animated.Image
//         source={require("../../assets/images/climbio-icon1.png")}
//         style={[styles.logo, { opacity: logoOpacity, transform: [{ scale: logoScale }] }]}
//       />
//       <Text style={styles.brand}>Smart Toolkits for MSMEs</Text>

//       {/* Card (fade + slide-up) */}
//       <Animated.View
//         style={[
//           styles.card,
//           { opacity: cardOpacity, transform: [{ translateY: cardTranslateY }] },
//         ]}
//       >
//         <Text style={styles.title}>Welcome Back 👋</Text>
//         <Text style={styles.subtitle}>Login to continue</Text>

//         {/* pill inputs */}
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

//         <View style={styles.inputWrap}>
//           <Ionicons name="lock-closed-outline" size={18} color="#64748b" style={styles.leftIcon} />
//           <TextInput
//             value={password}
//             onChangeText={setPassword}
//             placeholder="Password"
//             placeholderTextColor="#94a3b8"
//             secureTextEntry={secure}
//             style={styles.input}
//           />
//           <TouchableOpacity onPress={() => setSecure(!secure)} style={styles.eye}>
//             <Ionicons name={secure ? "eye-off-outline" : "eye-outline"} size={18} color="#64748b" />
//           </TouchableOpacity>
//         </View>

//         {!!err && <Text style={styles.error}>{err}</Text>}

//         {/* subtle blue gradient button */}
//         <TouchableOpacity style={styles.cta} onPress={onLogin} disabled={loading}>
//           <LinearGradient
//             colors={["#60a5fa", "#3b82f6"]} // light → medium blue
//             start={{ x: 0, y: 0 }}
//             end={{ x: 1, y: 1 }}
//             style={styles.ctaGrad}
//           >
//             {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.ctaText}>LOGIN</Text>}
//           </LinearGradient>
//         </TouchableOpacity>

//         <View style={styles.linksRow}>
//           <TouchableOpacity onPress={() => router.push("/auth/register")}>
//             <Text style={styles.link}>Create account</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={() => router.push("/auth/forgot-password")}>
//             <Text style={styles.link}>Forgot password?</Text>
//         </TouchableOpacity>
//         </View>
//       </Animated.View>
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, alignItems: "center", justifyContent: "flex-start", paddingTop: 80 },

//   // gradient background circles
//   circle: {
//     position: "absolute",
//     width: 320,
//     height: 320,
//     borderRadius: 160,
//     opacity: 0.65,
//   },
//   circleTop: { top: -100, right: -60 },
//   circleBottom: { bottom: -120, left: -80 },

//   // subtle floaters (very light)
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
//     width: 150,
//     height: 150,
//     resizeMode: "contain",
//     alignSelf: "center",
//   },
//   brand: {
//     fontSize: 22,
//     fontWeight: "800",
//     color: "#0f172a",
//     textAlign: "center",
//     marginBottom: 10,
//   },

//   card: {
//     width: "88%",
//     padding: 22,
//     marginTop: 30,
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
//     borderRadius: 9999, // pill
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
//   ctaText: { color: "#fff", fontSize: 16, fontWeight: "800", letterSpacing: 0.3 },

//   linksRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginTop: 14,
//     paddingHorizontal: 8,
//   },
//   link: { color: "#2563eb", fontWeight: "600" },
// });



// accessibility function
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import * as Speech from "expo-speech";
import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  AccessibilityInfo,
  ActivityIndicator,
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

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secure, setSecure] = useState(true);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const { t } = useTranslation();

  const { highContrast, largeText, voiceFeedback } = useAccessibility();

  // blobs + animations
  const blob1 = useRef(new Animated.Value(0)).current;
  const blob2 = useRef(new Animated.Value(0)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.9)).current;
  const cardOpacity = useRef(new Animated.Value(0)).current;
  const cardTranslateY = useRef(new Animated.Value(50)).current;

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

  const onLogin = async () => {
    setErr("");
    if (!email || !password) {
      setErr("Please enter email and password.");
      if (voiceFeedback) Speech.speak("Please enter email and password");
      return;
    }
    try {
      setLoading(true);

      const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();
      if (voiceFeedback) {
        if (isScreenReaderEnabled) {
          AccessibilityInfo.announceForAccessibility("Logging in");
        } else {
          Speech.speak("Logging in");
        }
      }

      await signInWithEmailAndPassword(auth, email.trim(), password);
      if (voiceFeedback) Speech.speak("Login successful");
    } catch (e: any) {
      const msg = e?.message ?? "Login failed";
      setErr(msg);
      if (voiceFeedback) Speech.speak(msg);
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
      {/* bg circles */}
      {!highContrast && (
        <>
          <LinearGradient
            colors={["#d7ebff", "#edf6ff"]}
            start={{ x: 0.2, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.circle, styles.circleTop]}
          />
          <LinearGradient
            colors={["#eaf2ff", "#dbeafe"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.circle, styles.circleBottom]}
          />
        </>
      )}

      {/* animated blobs */}
      {!highContrast && (
        <>
          <Animated.View style={[styles.blob, styles.blobA, blob1Style]} />
          <Animated.View style={[styles.blob, styles.blobB, blob2Style]} />
        </>
      )}

      {/* Logo */}
      <Animated.Image
        source={require("../../assets/images/climbio-icon1.png")}
        style={[
          styles.logo,
          { opacity: logoOpacity, transform: [{ scale: logoScale }] },
          highContrast && { tintColor: "#FFD700" },
        ]}
        accessibilityLabel="Climbio App Logo"
      />
      <Text
        style={[
          styles.brand,
          largeText && { fontSize: 26 },
          highContrast && { color: "#FFD700" },
        ]}
        accessibilityLabel="Smart Toolkits for MSMEs"
      >
       {t("Smart Toolkits for MSMEs")} 
      </Text>

      {/* Login Card */}
      <Animated.View
        style={[
          styles.card,
          { opacity: cardOpacity, transform: [{ translateY: cardTranslateY }] },
          highContrast && { backgroundColor: "#111", borderColor: "#FFD700" },
        ]}
      >
        <Text
          style={[styles.title, largeText && { fontSize: 28 }, highContrast && { color: "#fff" }]}
          accessibilityLabel="Welcome Back"
        >
         {t("Welcome Back 👋")} 
        </Text>
        <Text
          style={[styles.subtitle, largeText && { fontSize: 18 }, highContrast && { color: "#ccc" }]}
        >
          {t("Login to continue")}
        </Text>

        {/* Email */}
        <View style={styles.inputWrap}>
          <Ionicons name="mail-outline" size={18} color="#64748b" style={styles.leftIcon} />
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder={t("Email")}
            placeholderTextColor="#94a3b8"
            autoCapitalize="none"
            keyboardType="email-address"
            style={[styles.input, largeText && { fontSize: 18 }, highContrast && { color: "#fff" }]}
            accessible={true}
            accessibilityLabel="Email input"
          />
        </View>

        {/* Password */}
        <View style={styles.inputWrap}>
          <Ionicons name="lock-closed-outline" size={18} color="#64748b" style={styles.leftIcon} />
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder={t("Password")}
            placeholderTextColor="#94a3b8"
            secureTextEntry={secure}
            style={[styles.input, largeText && { fontSize: 18 }, highContrast && { color: "#fff" }]}
            accessible={true}
            accessibilityLabel="Password input"
          />
          <TouchableOpacity
            onPress={() => setSecure(!secure)}
            style={styles.eye}
            accessibilityRole="button"
            accessibilityLabel={secure ? "Show password" : "Hide password"}
          >
            <Ionicons name={secure ? "eye-off-outline" : "eye-outline"} size={18} color="#64748b" />
          </TouchableOpacity>
        </View>

        {!!err && (
          <Text
            style={[styles.error, largeText && { fontSize: 16 }]}
            accessibilityLiveRegion="assertive"
          >
            {err}
          </Text>
        )}

        {/* Login button */}
        <TouchableOpacity
          style={styles.cta}
          onPress={onLogin}
          disabled={loading}
          accessibilityRole="button"
          accessibilityLabel="Login button"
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
              <Text
                style={[
                  styles.ctaText,
                  largeText && { fontSize: 20 },
                  highContrast && { color: "#000" },
                ]}
              >
                {t("LOGIN")}
              </Text>
            )}
          </LinearGradient>
        </TouchableOpacity>

        {/* Links */}
        <View style={styles.linksRow}>
          <TouchableOpacity
            onPress={() => router.push("/auth/register")}
            accessibilityRole="button"
            accessibilityLabel="Create account"
          >
            <Text style={[styles.link, highContrast && { color: "#FFD700" }]}>
              {t("Create account")}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push("/auth/forgot-password")}
            accessibilityRole="button"
            accessibilityLabel="Forgot password"
          >
            <Text style={[styles.link, highContrast && { color: "#FFD700" }]}>
              {t("Forgot password?")}
            </Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: "center", justifyContent: "flex-start", paddingTop: 80 },
  circle: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 160,
    opacity: 0.65,
  },
  circleTop: { top: -100, right: -60 },
  circleBottom: { bottom: -120, left: -80 },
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
  logo: {
    width: 150,
    height: 150,
    resizeMode: "contain",
    alignSelf: "center",
  },
  brand: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0f172a",
    textAlign: "center",
    marginBottom: 10,
  },
  card: {
    width: "88%",
    padding: 22,
    marginTop: 30,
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
  eye: { padding: 6 },
  error: { color: "#dc2626", textAlign: "center", marginTop: 8 },
  cta: { marginTop: 14, borderRadius: 9999, overflow: "hidden" },
  ctaGrad: { paddingVertical: 14, alignItems: "center" },
  ctaText: { color: "#fff", fontSize: 16, fontWeight: "800", letterSpacing: 0.3 },
  linksRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
    paddingHorizontal: 8,
  },
  link: { color: "#2563eb", fontWeight: "600" },
});
