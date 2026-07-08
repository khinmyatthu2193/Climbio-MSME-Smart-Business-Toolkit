// // app/(tabs)/calendar.tsx
// import { useRouter } from "expo-router";
// import { collection, doc, getDocs, updateDoc } from "firebase/firestore";
// import React, { useEffect, useState } from "react";
// import {
//   Image,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { Calendar } from "react-native-calendars";
// import { auth, db } from "../../firebase/firebaseConfig";

// type Reminder = {
//   id: string;
//   customerId: string;
//   customerName: string;
//   note: string;
//   date: string; // YYYY-MM-DD
//   status: "Done" | "Pending";
// };

// type DateObject = {
//   dateString: string; // "2025-08-22"
//   day: number;
//   month: number;
//   year: number;
//   timestamp: number;
// };

// export default function CalendarScreen() {
//   const [reminders, setReminders] = useState<Reminder[]>([]);
//   const [selectedDate, setSelectedDate] = useState<string>("");
//   const router = useRouter();

//   // ✅ Load reminders from Firestore
//   useEffect(() => {
//     const loadReminders = async () => {
//       try {
//         const user = auth.currentUser;
//         if (!user) return;
//         const remindersRef = collection(db, "users", user.uid, "reminders");
//         const snapshot = await getDocs(remindersRef);
//         const data = snapshot.docs.map((doc) => ({
//           id: doc.id,
//           ...doc.data(),
//         })) as Reminder[];
//         setReminders(data);
//       } catch (error) {
//         console.error("Error loading reminders:", error);
//       }
//     };
//     loadReminders();
//   }, []);

//   // ✅ Mark dots for calendar
//   const marked = reminders.reduce<
//     Record<string, { marked: boolean; dotColor: string }>
//   >((acc, r) => {
//     acc[r.date] = {
//       marked: true,
//       dotColor: r.status === "Done" ? "green" : "orange",
//     };
//     return acc;
//   }, {});

//   // ✅ Mark reminder as done
//   const handleMarkDone = async (id: string) => {
//     try {
//       const user = auth.currentUser;
//       if (!user) return;

//       const docRef = doc(db, "users", user.uid, "reminders", id);
//       await updateDoc(docRef, { status: "Done" });

//       setReminders((prev) =>
//         prev.map((r) => (r.id === id ? { ...r, status: "Done" } : r))
//       );
//     } catch (err) {
//       console.error("Error marking as done:", err);
//     }
//   };

//   // ✅ Filter reminders by selected date
//   const remindersForDay = reminders.filter((r) => r.date === selectedDate);

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.headerRow}>
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() => router.replace("/")}
//         >
//           <Image
//             source={require("../../assets/images/back.png")}
//             style={styles.backImage}
//           />
//         </TouchableOpacity>
//         <Text style={styles.title}>Calendar</Text>
//       </View>

//       {/* Calendar */}
//       <Calendar
//         onDayPress={(day: DateObject) => setSelectedDate(day.dateString)}
//         markedDates={{
//           ...marked,
//           ...(selectedDate && {
//             [selectedDate]: { selected: true, selectedColor: "#395886" },
//           }),
//         }}
//         theme={{
//           todayTextColor: "#395886",
//           arrowColor: "#395886",
//         }}
//       />

//       {/* Reminders list */}
//       <View style={styles.listContainer}>
//         <Text style={styles.subtitle}>
//           {selectedDate ? `Reminders for ${selectedDate}` : "Select a date"}
//         </Text>

//         {selectedDate && remindersForDay.length === 0 && (
//           <Text style={styles.empty}>No reminders yet.</Text>
//         )}

//         <ScrollView>
//           {remindersForDay.map((r) => (
//             <TouchableOpacity
//               key={r.id}
//               style={styles.card}
//               onPress={() =>
//                 router.push({
//                   pathname: "/(tabs)/reminder-notification-form",
//                   params: { id: r.id },
//                 })
//               }
//             >
//               <Text style={styles.note}>
//                 {r.customerName} said “{r.note}”
//               </Text>
//               <View style={styles.row1}>
//                 <Text style={styles.date}>ID: {r.customerId}</Text>
//                 {r.status === "Done" ? (
//                   <View style={styles.doneLabel}>
//                     <Text style={styles.doneText}>Done</Text>
//                   </View>
//                 ) : (
//                   <TouchableOpacity
//                     style={styles.pendingLabel}
//                     onPress={() => handleMarkDone(r.id)}
//                   >
//                     <Text style={styles.pendingText}>Pending</Text>
//                   </TouchableOpacity>
//                 )}
//               </View>
//             </TouchableOpacity>
//           ))}
//         </ScrollView>
//       </View>

//       {/* FAB */}
//       {selectedDate && (
//         <TouchableOpacity
//           style={styles.fab}
//           onPress={() =>
//             router.push({
//               pathname: "/(tabs)/reminder-notification-form",
//               params: { date: selectedDate },
//             })
//           }
//         >
//           <Text style={styles.fabText}>＋</Text>
//         </TouchableOpacity>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#fff", padding: 18 },
//   listContainer: { flex: 1, padding: 16 },
//   subtitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
//   title: {
//     fontSize: 30,
//     fontWeight: "bold",
//     marginBottom: 12,
//     color: "#395886",
//     marginRight: 140,
//   },
//   empty: { fontSize: 16, color: "#999", marginTop: 10 },
//   card: {
//     padding: 12,
//     borderRadius: 8,
//     backgroundColor: "#395886",
//     marginBottom: 10,
//   },
//   note: { color: "#fff", fontSize: 15 },
//   date: { color: "#fff", marginTop: 6 },
//   fab: {
//     position: "absolute",
//     bottom: 30,
//     right: 30,
//     backgroundColor: "#3b5998",
//     borderRadius: 30,
//     width: 56,
//     height: 56,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   fabText: { color: "#fff", fontSize: 28, marginBottom: 2 },
//   backImage: { width: 24, height: 24, tintColor: "#395886" },
//   headerRow: {
//     flexDirection: "row",
//     alignItems: "stretch",
//     marginBottom: 20,
//     marginTop: 30,
//   },
//   backButton: { padding: 10 },
//   row1: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginTop: 10,
//     alignItems: "center",
//   },
//   doneLabel: { backgroundColor: "#069503", padding: 6, borderRadius: 6 },
//   doneText: { color: "#fff" },
//   pendingLabel: { backgroundColor: "#ffcc00", padding: 6, borderRadius: 6 },
//   pendingText: { color: "#000" },
// });

//accessibility function
// app/(tabs)/calendar.tsx
// app/(tabs)/calendar.tsx
// app/(tabs)/calendar.tsx
// app/(tabs)/calendar.tsx
import { useRouter } from "expo-router";
import * as Speech from "expo-speech";
import { collection, doc, getDocs, updateDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  AccessibilityInfo,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Calendar } from "react-native-calendars";
import { useAccessibility } from "../../context/accessibility-context";
import { auth, db } from "../../firebase/firebaseConfig";

type Reminder = {
  id: string;
  customerId: string;
  customerName: string;
  note: string;
  date: string; // YYYY-MM-DD
  status: "Done" | "Pending";
};

type DateObject = {
  dateString: string;
  day: number;
  month: number;
  year: number;
  timestamp: number;
};

export default function CalendarScreen() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const router = useRouter();
  const { highContrast, largeText, voiceFeedback } = useAccessibility();

  // Load reminders
  useEffect(() => {
    const loadReminders = async () => {
      try {
        const user = auth.currentUser;
        if (!user) return;
        const remindersRef = collection(db, "users", user.uid, "reminders");
        const snapshot = await getDocs(remindersRef);
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Reminder[];
        setReminders(data);
      } catch (error) {
        console.error("Error loading reminders:", error);
      }
    };
    loadReminders();
  }, []);

  // Mark reminder as done
  const handleMarkDone = async (id: string) => {
    try {
      const user = auth.currentUser;
      if (!user) return;
      const docRef = doc(db, "users", user.uid, "reminders", id);
      await updateDoc(docRef, { status: "Done" });
      setReminders((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: "Done" } : r))
      );

      if (voiceFeedback) {
        const isScreenReader = await AccessibilityInfo.isScreenReaderEnabled();
        if (isScreenReader) {
          AccessibilityInfo.announceForAccessibility("Reminder marked as done");
        } else {
          Speech.speak("Reminder marked as done");
        }
      }
    } catch (err) {
      console.error("Error marking as done:", err);
    }
  };

  // Handle day press
  const handleDayPress = (day: DateObject) => {
    setSelectedDate(day.dateString);
    if (voiceFeedback) {
      const msg = `Selected date ${day.dateString}`;
      AccessibilityInfo.isScreenReaderEnabled().then((screenReaderEnabled) =>
        screenReaderEnabled ? AccessibilityInfo.announceForAccessibility(msg) : Speech.speak(msg)
      );
    }
  };

  // Build marked dates for calendar
  const markedDates = reminders.reduce<Record<string, { marked: boolean; dotColor: string }>>(
    (acc, r) => {
      acc[r.date] = {
        marked: true,
        dotColor: r.status === "Done" ? "green" : "orange", // colored dots
      };
      return acc;
    },
    {}
  );

  const remindersForDay = reminders.filter((r) => r.date === selectedDate);

  return (
    <View style={[styles.container, highContrast && { backgroundColor: "#000" }]}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={async () => {
            if (voiceFeedback) {
              const msg = "Going back";
              const isScreenReader = await AccessibilityInfo.isScreenReaderEnabled();
              isScreenReader ? AccessibilityInfo.announceForAccessibility(msg) : Speech.speak(msg);
            }
            router.replace("/");
          }}
          accessibilityRole="button"
          accessibilityLabel="Go back to home screen"
        >
          <Image
            source={require("../../assets/images/back.png")}
            style={[styles.backImage, highContrast && { tintColor: "#FFD700" }]}
          />
        </TouchableOpacity>
        <Text style={[styles.title, largeText && { fontSize: 36 }, highContrast && { color: "#fff" }]}>
          Calendar
        </Text>
      </View>

      {/* Calendar */}
      <Calendar
        dayComponent={({ date, state }) => {
          if (!date) return <View style={{ paddingVertical: 8 }} />;
          const disabled = state === "disabled";
          const remindersForThisDay = reminders.filter((r) => r.date === date.dateString);
          const hasReminder = remindersForThisDay.length > 0;

          return (
            <TouchableOpacity
              accessible
              accessibilityRole="button"
              accessibilityLabel={`Date ${date.dateString}${
                disabled ? ", disabled" : ""
              }${hasReminder ? ", has reminders" : ", no reminders"}`}
              onPress={() => handleDayPress(date)}
              disabled={disabled}
              style={{ paddingVertical: 6 }}
            >
              <Text style={{ textAlign: "center", color: disabled ? "gray" : "#395886" }}>
                {date.day}
              </Text>
              {/* Colored dot for each reminder */}
              {remindersForThisDay.map((r) => (
                <View
                  key={r.id}
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: r.status === "Done" ? "green" : "orange",
                    alignSelf: "center",
                    marginTop: 2,
                  }}
                />
              ))}
            </TouchableOpacity>
          );
        }}
        onDayPress={handleDayPress}
        markedDates={{
          ...markedDates,
          ...(selectedDate && { [selectedDate]: { selected: true, selectedColor: "#395886" } }),
        }}
        theme={{
          todayTextColor: highContrast ? "#FFD700" : "#395886",
          arrowColor: highContrast ? "#FFD700" : "#395886",
        }}
        accessibilityLabel="Interactive calendar. Tap a date to see reminders."
      />

      {/* Reminders list */}
      <View style={styles.listContainer}>
        <Text style={[styles.subtitle, largeText && { fontSize: 22 }, highContrast && { color: "#fff" }]}>
          {selectedDate ? `Reminders for ${selectedDate}` : "Select a date"}
        </Text>

        {selectedDate && remindersForDay.length === 0 && (
          <Text
            style={[styles.empty, largeText && { fontSize: 18 }, highContrast && { color: "#ccc" }]}
            accessibilityLabel="No reminders for this date"
          >
            No reminders yet.
          </Text>
        )}

        <ScrollView>
          {remindersForDay.map((r) => (
            <TouchableOpacity
              key={r.id}
              style={[styles.card, highContrast && { backgroundColor: "#222" }]}
              onPress={() =>
                router.push({ pathname: "/(tabs)/reminder-notification-form", params: { id: r.id } })
              }
              accessibilityRole="button"
              accessibilityLabel={`Reminder from ${r.customerName}, note: ${r.note}, status: ${r.status}`}
            >
              <Text style={[styles.note, largeText && { fontSize: 18 }, highContrast && { color: "#fff" }]}>
                {r.customerName} said “{r.note}”
              </Text>
              <View style={styles.row1}>
                <Text style={[styles.date, highContrast && { color: "#fff" }]}>ID: {r.customerId}</Text>
                {r.status === "Done" ? (
                  <View style={styles.doneLabel}>
                    <Text style={[styles.doneText, largeText && { fontSize: 16 }]}>Done</Text>
                  </View>
                ) : (
                  <TouchableOpacity
                    style={styles.pendingLabel}
                    onPress={() => handleMarkDone(r.id)}
                    accessibilityRole="button"
                    accessibilityLabel={`Mark reminder from ${r.customerName} as done`}
                  >
                    <Text style={[styles.pendingText, largeText && { fontSize: 16 }]}>Pending</Text>
                  </TouchableOpacity>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* FAB */}
      {selectedDate && (
        <TouchableOpacity
          style={[styles.fab, highContrast && { backgroundColor: "#FFD700" }]}
          onPress={async () => {
            if (voiceFeedback) {
              const msg = "Adding new reminder";
              const isScreenReader = await AccessibilityInfo.isScreenReaderEnabled();
              isScreenReader ? AccessibilityInfo.announceForAccessibility(msg) : Speech.speak(msg);
            }
            router.push({ pathname: "/(tabs)/reminder-notification-form", params: { date: selectedDate } });
          }}
          accessibilityRole="button"
          accessibilityLabel="Add a new reminder"
        >
          <Text style={[styles.fabText, largeText && { fontSize: 34 }, highContrast && { color: "#000" }]}>＋</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 18 },
  listContainer: { flex: 1, padding: 16 },
  subtitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  title: { fontSize: 30, fontWeight: "bold", marginBottom: 12, color: "#395886", marginRight: 140 },
  empty: { fontSize: 16, color: "#999", marginTop: 10 },
  card: { padding: 12, borderRadius: 8, backgroundColor: "#395886", marginBottom: 10 },
  note: { color: "#fff", fontSize: 15 },
  date: { color: "#fff", marginTop: 6 },
  fab: { position: "absolute", bottom: 30, right: 30, backgroundColor: "#3b5998", borderRadius: 30, width: 56, height: 56, justifyContent: "center", alignItems: "center" },
  fabText: { color: "#fff", fontSize: 28, marginBottom: 2 },
  backImage: { width: 24, height: 24, tintColor: "#395886" },
  headerRow: { flexDirection: "row", alignItems: "stretch", marginBottom: 20, marginTop: 30 },
  backButton: { padding: 10 },
  row1: { flexDirection: "row", justifyContent: "space-between", marginTop: 10, alignItems: "center" },
  doneLabel: { backgroundColor: "#069503", padding: 6, borderRadius: 6 },
  doneText: { color: "#fff" },
  pendingLabel: { backgroundColor: "#ffcc00", padding: 6, borderRadius: 6 },
  pendingText: { color: "#000" },
});
