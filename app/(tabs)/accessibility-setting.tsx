// import React from "react";
// import { ScrollView, StyleSheet, Switch, Text, View } from "react-native";
// import { useAccessibility } from "../../context/accessibility-context";

// export default function AccessibilitySettings() {
//   const { highContrast, setHighContrast, largeText, setLargeText, voiceFeedback, setVoiceFeedback } =
//     useAccessibility();

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>Accessibility Settings</Text>

//       <View style={styles.settingRow}>
//         <Text style={styles.label}>High Contrast Mode</Text>
//         <Switch value={highContrast} onValueChange={setHighContrast} />
//       </View>

//       <View style={styles.settingRow}>
//         <Text style={styles.label}>Large Text</Text>
//         <Switch value={largeText} onValueChange={setLargeText} />
//       </View>

//       <View style={styles.settingRow}>
//         <Text style={styles.label}>Voice Feedback</Text>
//         <Switch value={voiceFeedback} onValueChange={setVoiceFeedback} />
//       </View>

//       <Text style={styles.note}>
//         These settings will improve usability for users with different needs.
//       </Text>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     backgroundColor: "#f2f7fb",
//     flexGrow: 1,
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: "bold",
//     marginBottom: 20,
//     color: "#395886",
//   },
//   settingRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 15,
//     paddingVertical: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: "#ddd",
//   },
//   label: {
//     fontSize: 16,
//     color: "#333",
//   },
//   note: {
//     fontSize: 14,
//     color: "#666",
//     marginTop: 20,
//   },
// });



// accessibility function
// app/(tabs)/accessibility-setting.tsx
// app/(tabs)/accessibility-setting.tsx
import { useRouter } from "expo-router";
import * as Speech from "expo-speech";
import React from "react";
import { AccessibilityInfo, Image, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import { useAccessibility } from "../../context/accessibility-context";

export default function AccessibilitySettings() {
  const router = useRouter();
  const {
    highContrast,
    setHighContrast,
    largeText,
    setLargeText,
    voiceFeedback,
    setVoiceFeedback,
  } = useAccessibility();

  // Announce when a setting changes
  const handleToggle = async (settingName: string, value: boolean) => {
    if (voiceFeedback) {
      try {
        const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();
        const msg = `${settingName} ${value ? "enabled" : "disabled"}`;
        if (isScreenReaderEnabled) {
          AccessibilityInfo.announceForAccessibility(msg);
        } else {
          Speech.speak(msg);
        }
      } catch (err) {
        console.error("Accessibility toggle error:", err);
      }
    }
  };

  return (
    <ScrollView
      contentContainerStyle={[styles.container, highContrast && { backgroundColor: "#000" }]}
    >
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          style={styles.backButton}
          onPress={() => router.replace("/")}
        >
          <Image
            source={require("../../assets/images/back.png")}
            style={[styles.backImage, highContrast && { tintColor: "#FFD700" }]}
          />
        </TouchableOpacity>

        <Text
          style={[styles.stitle, largeText && { fontSize: 34 }, highContrast && { color: "#fff" }]}
          accessibilityLabel="Accessibility Settings"
        >
          Accessibility Settings
        </Text>
      </View>

      {/* Accessibility toggles */}
      <View style={{ marginTop: 20 }}>
        {/* High Contrast Mode */}
        <View style={styles.settingRow}>
          <Text style={[styles.label, largeText && { fontSize: 18 }, highContrast && { color: "#FFD700" }]}>
            High Contrast Mode
          </Text>
          <Switch
            value={highContrast}
            onValueChange={(v) => {
              setHighContrast(v);
              handleToggle("High Contrast Mode", v);
            }}
          />
        </View>

        {/* Large Text */}
        <View style={styles.settingRow}>
          <Text style={[styles.label, largeText && { fontSize: 18 }, highContrast && { color: "#FFD700" }]}>
            Large Text
          </Text>
          <Switch
            value={largeText}
            onValueChange={(v) => {
              setLargeText(v);
              handleToggle("Large Text", v);
            }}
          />
        </View>

        {/* Voice Feedback */}
        <View style={styles.settingRow}>
          <Text style={[styles.label, largeText && { fontSize: 18 }, highContrast && { color: "#FFD700" }]}>
            Voice Feedback
          </Text>
          <Switch
            value={voiceFeedback}
            onValueChange={(v) => {
              setVoiceFeedback(v);
              handleToggle("Voice Feedback", v);
            }}
          />
        </View>

        <Text style={[styles.note, largeText && { fontSize: 16 }, highContrast && { color: "#ccc" }]}>
          These settings will improve usability for users with different needs. Voice Feedback will announce actions
          and changes when enabled.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    backgroundColor: "#f2f7fb",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 30,
  },
  backButton: { padding: 10 },
  backImage: { width: 24, height: 24, tintColor: "#395886" },
  stitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginLeft: 15,
    color: "#395886",
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  label: {
    fontSize: 16,
    color: "#333",
  },
  note: {
    fontSize: 14,
    color: "#666",
    marginTop: 20,
  },
});
