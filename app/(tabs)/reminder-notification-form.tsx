// import DateTimePicker from '@react-native-community/datetimepicker';
// import { useLocalSearchParams, useRouter } from 'expo-router';
// import { addDoc, collection, doc, getDoc, updateDoc } from 'firebase/firestore';
// import React, { useEffect, useState } from 'react';
// import { Alert, Button, Image, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
// import { useCustomerContext } from '../../context/customer-context';
// import { auth, db } from '../../firebase/firebaseConfig';

// export default function ReminderForm() {
//   const router = useRouter();
//   const { customers } = useCustomerContext();

//   const { customer: customerParam, id } = useLocalSearchParams<{ customer?: string; id?: string }>();
//   const customerData = customerParam ? JSON.parse(customerParam) : null;

//   const [customerName, setCustomerName] = useState(customerData?.name || '');
//   const [customerId, setCustomerId] = useState(customerData?.id || '');
//   const [note, setNote] = useState('');
//   const [date, setDate] = useState('');
//   const [showDatePicker, setShowDatePicker] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);

//   useEffect(() => {
//     if (id) {
//       loadReminder();
//       setIsEditing(true);
//     }
//   }, [id]);

//   const loadReminder = async () => {
//     const user = auth.currentUser;
//     if (!user || !id) return;
//     const ref = doc(db, "users", user.uid, "reminders", id);
//     const snap = await getDoc(ref);
//     if (snap.exists()) {
//       const data = snap.data();
//       setCustomerName(data.customerName);
//       setCustomerId(data.customerId);
//       setNote(data.note);
//       setDate(data.date);
//     }
//   };

//   const handleDateChange = (event: any, selectedDate?: Date) => {
//     setShowDatePicker(false);
//     if (selectedDate) {
//       const formatted = selectedDate.toISOString().split('T')[0];
//       setDate(formatted);
//     }
//   };

//   const handleSubmit = async () => {
//     if (!customerName || !note || !date) {
//       Alert.alert('Error', 'Please fill all fields');
//       return;
//     }

//     const user = auth.currentUser;
//     if (!user) {
//       Alert.alert('Error', 'You must be logged in.');
//       return;
//     }

//     const reminderData = {
//       customerName,
//       customerId,
//       note,
//       date,
//       status: 'Pending',
//     };

//     try {
//       if (isEditing && id) {
//         const ref = doc(db, "users", user.uid, "reminders", id);
//         await updateDoc(ref, reminderData);
//       } else {
//         const ref = collection(db, "users", user.uid, "reminders");
//         await addDoc(ref, reminderData);
//       }

//       Alert.alert('Success', 'Reminder saved successfully!');
//       //router.push('/(tabs)/reminder-notification');
//       router.push('/(tabs)/calendar');
//     } catch (error) {
//       console.error("Error saving reminder:", error);
//       Alert.alert('Error', 'Failed to save reminder.');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <View style={styles.headerRow}>
//         <TouchableOpacity
//           style={styles.backButton}
//           // onPress={() => router.push('/(tabs)/reminder-notification')}
//           onPress={() => router.push('/(tabs)/calendar')}
//         >
//           <Image
//             source={require('../../assets/images/back.png')}
//             style={styles.backImage}
//           />
//         </TouchableOpacity>
//         <Text style={styles.title}>Reminder Notification Form</Text>
//       </View>

//       <Text style={styles.label}>Name</Text>
//       <TouchableOpacity onPress={() => router.push('/(tabs)/customer-list?from=reminder-notification-form')}>
//         <TextInput value={customerName} editable={false} style={styles.input} />
//       </TouchableOpacity>

//       <Text style={styles.label}>Customer ID</Text>
//       <TextInput value={customerId} editable={false} style={styles.input} />

//       <Text style={styles.label}>Date</Text>
//       <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.input}>
//         <Text style={{ color: date ? '#000' : '#aaa' }}>
//           {date || 'Select a date'}
//         </Text>
//       </TouchableOpacity>
//       {showDatePicker && (
//         <DateTimePicker
//           value={new Date()}
//           mode="date"
//           display={Platform.OS === 'ios' ? 'spinner' : 'default'}
//           onChange={handleDateChange}
//         />
//       )}

//       <TextInput
//         placeholder="Enter reminder note..."
//         value={note}
//         onChangeText={setNote}
//         style={styles.textArea}
//       />

//       <View style={{ marginTop: 10 }}>
//         <Button title="Submit" onPress={handleSubmit} color="#395886" />
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 18 },
//   headerRow: { flexDirection: 'row', alignItems: 'stretch', marginBottom: 20, marginTop: 30 },
//   backButton: { padding: 10 },
//   backImage: { width: 24, height: 24, tintColor: '#395886', marginLeft: -10 },
//   title: { fontSize: 30, fontWeight: 'bold', color: '#395886', marginLeft: 10 },
//   label: { fontSize: 16, marginBottom: 4, color: '#333' },
//   input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 12, borderRadius: 6 },
//   textArea: { height: 120, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, fontSize: 16, backgroundColor: '#fff', marginBottom: 16, marginTop: 15 },
// });


//accessibility function
import DateTimePicker from "@react-native-community/datetimepicker";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as Speech from "expo-speech";
import { addDoc, collection, doc, getDoc, updateDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  AccessibilityInfo,
  Alert,
  Button,
  Image,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAccessibility } from "../../context/accessibility-context";
import { useCustomerContext } from "../../context/customer-context";
import { auth, db } from "../../firebase/firebaseConfig";

export default function ReminderForm() {
  const router = useRouter();
  const { customers } = useCustomerContext();
  const { highContrast, largeText, voiceFeedback } = useAccessibility();

  const { customer: customerParam, id } = useLocalSearchParams<{
    customer?: string;
    id?: string;
  }>();
  const customerData = customerParam ? JSON.parse(customerParam) : null;

  const [customerName, setCustomerName] = useState(customerData?.name || "");
  const [customerId, setCustomerId] = useState(customerData?.id || "");
  const [note, setNote] = useState("");
  const [date, setDate] = useState("");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (id) {
      loadReminder();
      setIsEditing(true);
    }
  }, [id]);

  const loadReminder = async () => {
    const user = auth.currentUser;
    if (!user || !id) return;
    const ref = doc(db, "users", user.uid, "reminders", id);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      setCustomerName(data.customerName);
      setCustomerId(data.customerId);
      setNote(data.note);
      setDate(data.date);
    }
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      const formatted = selectedDate.toISOString().split("T")[0];
      setDate(formatted);

      if (voiceFeedback) {
        AccessibilityInfo.isScreenReaderEnabled().then((enabled) => {
          if (enabled) {
            AccessibilityInfo.announceForAccessibility(
              `Date selected: ${formatted}`
            );
          } else {
            Speech.speak(`Date selected: ${formatted}`);
          }
        });
      }
    }
  };

  const handleSubmit = async () => {
    if (!customerName || !note || !date) {
      Alert.alert("Error", "Please fill all fields");
      if (voiceFeedback) {
        Speech.speak("Please fill all fields before submitting");
      }
      return;
    }

    const user = auth.currentUser;
    if (!user) {
      Alert.alert("Error", "You must be logged in.");
      return;
    }

    const reminderData = {
      customerName,
      customerId,
      note,
      date,
      status: "Pending",
    };

    try {
      if (isEditing && id) {
        const ref = doc(db, "users", user.uid, "reminders", id);
        await updateDoc(ref, reminderData);
      } else {
        const ref = collection(db, "users", user.uid, "reminders");
        await addDoc(ref, reminderData);
      }

      if (voiceFeedback) {
        AccessibilityInfo.isScreenReaderEnabled().then((enabled) => {
          if (enabled) {
            AccessibilityInfo.announceForAccessibility(
              "Reminder saved successfully"
            );
          } else {
            Speech.speak("Reminder saved successfully");
          }
        });
      }

      Alert.alert("Success", "Reminder saved successfully!");
      router.push("/(tabs)/calendar");
    } catch (error) {
      console.error("Error saving reminder:", error);
      Alert.alert("Error", "Failed to save reminder.");
    }
  };

  return (
    <View
      style={[styles.container, highContrast && { backgroundColor: "#000" }]}
    >
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.push("/(tabs)/calendar")}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Go back to calendar"
        >
          <Image
            source={require("../../assets/images/back.png")}
            style={[styles.backImage, highContrast && { tintColor: "#FFD700" }]}
          />
        </TouchableOpacity>
        <Text
          style={[
            styles.title,
            largeText && { fontSize: 34 },
            highContrast && { color: "#fff" },
          ]}
          accessibilityLabel="Reminder notification form"
        >
          Reminder Notification Form
        </Text>
      </View>

      {/* Customer Name */}
      <Text
        style={[
          styles.label,
          largeText && { fontSize: 18 },
          highContrast && { color: "#FFD700" },
        ]}
      >
        Name
      </Text>
      <TouchableOpacity
        onPress={() =>
          router.push("/(tabs)/customer-list?from=reminder-notification-form")
        }
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel="Select customer name"
      >
        <TextInput
          value={customerName}
          editable={false}
          style={[
            styles.input,
            highContrast && { backgroundColor: "#222", color: "#fff" },
            largeText && { fontSize: 18 },
          ]}
        />
      </TouchableOpacity>

      {/* Customer ID */}
      <Text
        style={[
          styles.label,
          largeText && { fontSize: 18 },
          highContrast && { color: "#FFD700" },
        ]}
      >
        Customer ID
      </Text>
      <TextInput
        value={customerId}
        editable={false}
        style={[
          styles.input,
          highContrast && { backgroundColor: "#222", color: "#fff" },
          largeText && { fontSize: 18 },
        ]}
        accessibilityLabel={`Customer ID ${customerId}`}
      />

      {/* Date */}
      <Text
        style={[
          styles.label,
          largeText && { fontSize: 18 },
          highContrast && { color: "#FFD700" },
        ]}
      >
        Date
      </Text>
      <TouchableOpacity
        onPress={() => setShowDatePicker(true)}
        style={[
          styles.input,
          highContrast && { backgroundColor: "#222" },
        ]}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel={
          date ? `Selected date is ${date}` : "Select a date"
        }
      >
        <Text
          style={{
            color: date ? (highContrast ? "#fff" : "#000") : "#aaa",
            fontSize: largeText ? 18 : 14,
          }}
        >
          {date || "Select a date"}
        </Text>
      </TouchableOpacity>
      {showDatePicker && (
        <DateTimePicker
          value={new Date()}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={handleDateChange}
        />
      )}

      {/* Note */}
      <TextInput
        placeholder="Enter reminder note..."
        placeholderTextColor={highContrast ? "#aaa" : "#666"}
        value={note}
        onChangeText={setNote}
        style={[
          styles.textArea,
          highContrast && { backgroundColor: "#222", color: "#fff" },
          largeText && { fontSize: 18 },
        ]}
        accessibilityLabel="Enter reminder note"
      />

      {/* Submit */}
      <View style={{ marginTop: 10 }}>
        <Button
          title="Submit"
          onPress={handleSubmit}
          color={highContrast ? "#FFD700" : "#395886"}
          accessibilityLabel="Submit reminder form"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 18 },
  headerRow: {
    flexDirection: "row",
    alignItems: "stretch",
    marginBottom: 20,
    marginTop: 30,
  },
  backButton: { padding: 10 },
  backImage: { width: 24, height: 24, tintColor: "#395886", marginLeft: -10 },
  title: { fontSize: 30, fontWeight: "bold", color: "#395886", marginLeft: 10 },
  label: { fontSize: 16, marginBottom: 4, color: "#333" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 12,
    borderRadius: 6,
  },
  textArea: {
    height: 120,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: "#fff",
    marginBottom: 16,
    marginTop: 15,
  },
});
