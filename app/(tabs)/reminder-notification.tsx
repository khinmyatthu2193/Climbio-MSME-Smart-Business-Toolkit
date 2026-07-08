// // File: reminder-notification.tsx
// import { useRouter } from 'expo-router';
// import { collection, doc, getDocs, updateDoc } from 'firebase/firestore';
// import React, { useEffect, useState } from 'react';
// import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import { auth, db } from '../../firebase/firebaseConfig';

// type Reminder = {
//   id: string;
//   customerName: string;
//   note: string;
//   date: string;
//   status: string;
// };

// export default function ReminderNotification() {
//   const [reminders, setReminders] = useState<Reminder[]>([]);
//   const [loading, setLoading] = useState(true);
//   const router = useRouter();

//   useEffect(() => {
//     const loadReminders = async () => {
//       try {
//         const user = auth.currentUser;
//         if (!user) return;

//         const remindersRef = collection(db, 'users', user.uid, 'reminders');
//         const snapshot = await getDocs(remindersRef);

//         const data: Reminder[] = snapshot.docs.map(doc => ({
//           id: doc.id,
//           ...doc.data(),
//         })) as Reminder[];

//         // Sort by date ascending
//         const sorted = data.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
//         setReminders(sorted);
//         setLoading(false);
//       } catch (error) {
//         console.error('Error loading reminders:', error);
//         setLoading(false);
//       }
//     };

//     loadReminders();
//   }, []);

//   // ✅ Handle marking as done
//   const handleMarkDone = async (id: string) => {
//     try {
//       const user = auth.currentUser;
//       if (!user) return;

//       // Update Firestore
//       const docRef = doc(db, 'users', user.uid, 'reminders', id);
//       await updateDoc(docRef, { status: 'Done' });

//       // Update local state instantly
//       setReminders(prev =>
//         prev.map(item => (item.id === id ? { ...item, status: 'Done' } : item))
//       );
//     } catch (error) {
//       console.error('Error updating status:', error);
//     }
//   };

//   const renderItem = (item: Reminder) => (
//     <TouchableOpacity
//       style={styles.card}
//       onPress={() =>
//         router.push({
//           pathname: '/(tabs)/reminder-notification-form',
//           params: { id: item.id },
//         })
//       }
//     >
//       <Text style={styles.sentenceText}>
//         {item.customerName} said "{item.note}"
//       </Text>

//       <View style={styles.row1}>
//         <Text style={styles.date}>Due: {item.date}</Text>

//         {item.status === 'Done' ? (
//           <View style={styles.doneLabel}>
//             <Text style={styles.doneText}>Done</Text>
//           </View>
//         ) : (
//           <TouchableOpacity
//             style={styles.pendingLabel}
//             onPress={() => handleMarkDone(item.id)}
//           >
//             <Text style={styles.pendingText}>Pending</Text>
//           </TouchableOpacity>
//         )}
//       </View>
//     </TouchableOpacity>
//   );

//   if (loading) {
//     return (
//       <View style={styles.center}>
//         <ActivityIndicator size="large" color="#395886" />
//         <Text>Loading Reminders...</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.wrapper}>
//       <View style={styles.container}>
//         <View style={styles.headerRow}>
//           <TouchableOpacity
//             style={styles.backButton}
//             onPress={() => router.replace('/')}
//           >
//             <Image
//               source={require('../../assets/images/back.png')}
//               style={styles.backImage}
//             />
//           </TouchableOpacity>
//           <Text style={styles.title}>Notification</Text>
//         </View>

//         {reminders.length === 0 ? (
//           <View style={styles.emptyContainer}>
//             <Image
//               source={require('../../assets/images/silent.png')}
//               style={styles.image}
//               resizeMode="contain"
//             />
//             <Text style={styles.emptyText}>No notification yet</Text>
//           </View>
//         ) : (
//           <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
//             {reminders.map(item => (
//               <View key={item.id}>{renderItem(item)}</View>
//             ))}
//           </ScrollView>
//         )}
//       </View>

//       {/* FAB */}
//       <TouchableOpacity
//         style={styles.fab}
//         onPress={() => router.push('/(tabs)/reminder-notification-form')}
//       >
//         <Text style={styles.fabText}>＋</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   wrapper: { flex: 1, position: 'relative' },
//   container: { flex: 1, padding: 18 },
//   title: {
//     fontSize: 30,
//     fontWeight: 'bold',
//     marginBottom: 12,
//     color: '#395886',
//     marginRight: 140,
//   },
//   card: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     padding: 12,
//     marginBottom: 10,
//     borderRadius: 8,
//     backgroundColor: '#395886',
//   },
//   date: { color: '#f9f9f9', marginTop: 20 },
//   backButton: { padding: 10 },
//   backImage: { width: 24, height: 24, tintColor: '#395886' },
//   headerRow: {
//     flexDirection: 'row',
//     alignItems: 'stretch',
//     marginBottom: 20,
//     marginTop: 30,
//   },
//   emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
//   emptyText: { fontSize: 18, color: '#aaa', marginTop: 5 },
//   fab: {
//     position: 'absolute',
//     bottom: 30,
//     right: 30,
//     backgroundColor: '#3b5998',
//     borderRadius: 30,
//     width: 56,
//     height: 56,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   fabText: { color: '#fff', fontSize: 28, marginBottom: 2 },
//   doneLabel: { backgroundColor: '#069503', padding: 8, borderRadius: 6 },
//   doneText: { color: '#fff' },
//   pendingLabel: { backgroundColor: '#ffcc00', padding: 8, borderRadius: 6 },
//   pendingText: { color: '#000' },
//   row1: { flexDirection: 'row', justifyContent: 'space-between' },
//   sentenceText: { color: '#fff', fontSize: 15, lineHeight: 24 },
//   center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
//   image: { width: 400, height: 200, marginTop: -130 },
// });


// accessibility function
// File: reminder-notification.tsx
import { useRouter } from "expo-router";
import * as Speech from "expo-speech";
import { collection, doc, getDocs, updateDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  AccessibilityInfo,
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAccessibility } from "../../context/accessibility-context";
import { auth, db } from "../../firebase/firebaseConfig";

type Reminder = {
  id: string;
  customerName: string;
  note: string;
  date: string;
  status: string;
};

export default function ReminderNotification() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { highContrast, largeText, voiceFeedback } = useAccessibility();

  useEffect(() => {
    const loadReminders = async () => {
      try {
        const user = auth.currentUser;
        if (!user) return;

        const remindersRef = collection(db, "users", user.uid, "reminders");
        const snapshot = await getDocs(remindersRef);

        const data: Reminder[] = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Reminder[];

        // Sort by date ascending
        const sorted = data.sort(
          (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
        );
        setReminders(sorted);
        setLoading(false);
      } catch (error) {
        console.error("Error loading reminders:", error);
        setLoading(false);
      }
    };

    loadReminders();
  }, []);

  const handleMarkDone = async (id: string) => {
    try {
      const user = auth.currentUser;
      if (!user) return;

      const docRef = doc(db, "users", user.uid, "reminders", id);
      await updateDoc(docRef, { status: "Done" });

      setReminders((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: "Done" } : item))
      );

      // Voice feedback
      if (voiceFeedback) {
        const isScreenReaderEnabled =
          await AccessibilityInfo.isScreenReaderEnabled();
        if (isScreenReaderEnabled) {
          AccessibilityInfo.announceForAccessibility("Reminder marked as done");
        } else {
          Speech.speak("Reminder marked as done");
        }
      }
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const handleOpenReminder = async (item: Reminder) => {
    try {
      if (voiceFeedback) {
        const isScreenReaderEnabled =
          await AccessibilityInfo.isScreenReaderEnabled();
        const msg = `Opening reminder for ${item.customerName}, note: ${item.note}`;
        if (isScreenReaderEnabled) {
          AccessibilityInfo.announceForAccessibility(msg);
        } else {
          Speech.speak(msg);
        }
      }

      router.push({
        pathname: "/(tabs)/reminder-notification-form",
        params: { id: item.id },
      });
    } catch (error) {
      router.push({
        pathname: "/(tabs)/reminder-notification-form",
        params: { id: item.id },
      });
    }
  };

  const renderItem = (item: Reminder) => (
    <TouchableOpacity
      style={[
        styles.card,
        highContrast && { backgroundColor: "#000", borderColor: "#FFD700" },
      ]}
      onPress={() => handleOpenReminder(item)}
      accessible={true}
      accessibilityRole="button"
      accessibilityLabel={`Reminder for ${item.customerName}, note: ${item.note}, due ${item.date}`}
    >
      <Text
        style={[
          styles.sentenceText,
          largeText && { fontSize: 18 },
          highContrast && { color: "#fff" },
        ]}
      >
        {item.customerName} said &quot;{item.note}&quot;
      </Text>

      <View style={styles.row1}>
        <Text
          style={[
            styles.date,
            largeText && { fontSize: 16 },
            highContrast && { color: "#FFD700" },
          ]}
        >
          Due: {item.date}
        </Text>

        {item.status === "Done" ? (
          <View
            style={[
              styles.doneLabel,
              highContrast && { backgroundColor: "#32a852" },
            ]}
            accessible={true}
            accessibilityLabel="Reminder is done"
          >
            <Text style={styles.doneText}>Done</Text>
          </View>
        ) : (
          <TouchableOpacity
            style={[
              styles.pendingLabel,
              highContrast && { backgroundColor: "#FFD700" },
            ]}
            onPress={() => handleMarkDone(item.id)}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel={`Mark reminder for ${item.customerName} as done`}
          >
            <Text
              style={[
                styles.pendingText,
                largeText && { fontSize: 16 },
                highContrast && { color: "#000" },
              ]}
            >
              Pending
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#395886" />
        <Text>Loading Reminders...</Text>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.wrapper,
        highContrast && { backgroundColor: "#000" },
      ]}
    >
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.replace("/")}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Go back to home screen"
          >
            <Image
              source={require("../../assets/images/back.png")}
              style={[
                styles.backImage,
                highContrast && { tintColor: "#FFD700" },
              ]}
            />
          </TouchableOpacity>
          <Text
            style={[
              styles.title,
              largeText && { fontSize: 34 },
              highContrast && { color: "#fff" },
            ]}
            accessibilityLabel="Reminder Notifications"
          >
            Notification
          </Text>
        </View>

        {reminders.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Image
              source={require("../../assets/images/silent.png")}
              style={styles.image}
              resizeMode="contain"
              accessibilityLabel="No notifications image"
            />
            <Text
              style={[
                styles.emptyText,
                largeText && { fontSize: 20 },
                highContrast && { color: "#fff" },
              ]}
              accessibilityLabel="No notifications yet"
            >
              No notification yet
            </Text>
          </View>
        ) : (
          <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
            {reminders.map((item) => (
              <View key={item.id}>{renderItem(item)}</View>
            ))}
          </ScrollView>
        )}
      </View>

      <TouchableOpacity
        style={[
          styles.fab,
          highContrast && { backgroundColor: "#FFD700" },
        ]}
        onPress={async () => {
          if (voiceFeedback) {
            const isScreenReaderEnabled =
              await AccessibilityInfo.isScreenReaderEnabled();
            if (isScreenReaderEnabled) {
              AccessibilityInfo.announceForAccessibility(
                "Opening add new reminder form"
              );
            } else {
              Speech.speak("Opening add new reminder form");
            }
          }
          router.push("/(tabs)/reminder-notification-form");
        }}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel="Add new reminder"
      >
        <Text
          style={[
            styles.fabText,
            highContrast && { color: "#000" },
          ]}
        >
          ＋
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, position: "relative" },
  container: { flex: 1, padding: 18 },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#395886",
    marginRight: 140,
  },
  card: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: "#395886",
  },
  date: { color: "#f9f9f9", marginTop: 20 },
  backButton: { padding: 10 },
  backImage: { width: 24, height: 24, tintColor: "#395886" },
  headerRow: {
    flexDirection: "row",
    alignItems: "stretch",
    marginBottom: 20,
    marginTop: 30,
  },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { fontSize: 18, color: "#aaa", marginTop: 5 },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 30,
    backgroundColor: "#3b5998",
    borderRadius: 30,
    width: 56,
    height: 56,
    justifyContent: "center",
    alignItems: "center",
  },
  fabText: { color: "#fff", fontSize: 28, marginBottom: 2 },
  doneLabel: { backgroundColor: "#069503", padding: 8, borderRadius: 6 },
  doneText: { color: "#fff" },
  pendingLabel: { backgroundColor: "#ffcc00", padding: 8, borderRadius: 6 },
  pendingText: { color: "#000" },
  row1: { flexDirection: "row", justifyContent: "space-between" },
  sentenceText: { color: "#fff", fontSize: 15, lineHeight: 24 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  image: { width: 400, height: 200, marginTop: -130 },
});
