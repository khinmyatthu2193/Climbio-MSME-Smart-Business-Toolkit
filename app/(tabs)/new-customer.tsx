// import { useLocalSearchParams, useRouter } from 'expo-router';
// import { getAuth } from 'firebase/auth';
// import { collection, getDocs, query, where } from 'firebase/firestore';
// import React, { useEffect, useState } from 'react';
// import { Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
// import PhoneInput from 'react-native-phone-number-input';
// import { useCustomerContext } from '../../context/customer-context';
// import { db } from '../../firebase/firebaseConfig';

// /* ---------------------------
//    Myanmar Phone Validation
// ---------------------------- */
// const mobileCode = "(09)";
// const countryCode = "(\\+?959)";
// const ooredoo = "(?:9[987654321]\\d{7})";
// const mytel = "(?:6[987654321]\\d{7})";
// const telenor = "(?:7[987654321]\\d{7})";
// const mpt2 = "2\\d{6,8}";
// const mpt3 = "3\\d{7,8}";
// const mpt4 = "4\\d{7,8}";
// const mpt5 = "5\\d{6}";
// const mpt6 = "6\\d{6}";
// const mpt7 = "7\\d{7}";
// const mpt8 = "8\\d{6,8}";
// const mpt9 = "9(?:0|1|9)\\d{5,6}";
// const mpt = `(?:${mpt2}|${mpt3}|${mpt4}|${mpt5}|${mpt6}|${mpt7}|${mpt8}|${mpt9})`;
// const allOperators = `(${ooredoo}|${telenor}|${mpt}|${mytel})`;
// const mmPhoneRegex = new RegExp(`^(${countryCode}|${mobileCode})?${allOperators}$`);

// const isValidPhone = (phone: string): boolean => mmPhoneRegex.test(phone.replace(/\s+/g, ""));
// const isValidEmail = (email: string) => /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,7}\b/.test(email.trim());

// /* ---------------------------
//    Component
// ---------------------------- */
// export default function NewCustomer() {
//   const { id } = useLocalSearchParams<{ id?: string }>();
//   const { from } = useLocalSearchParams<{ from?: string }>();

//   const { customers, addCustomer, updateCustomer } = useCustomerContext();
//   const router = useRouter();

//   const [name, setName] = useState('');
//   const [phone, setPhone] = useState('');
//   const [email, setEmail] = useState('');
//   const [address, setAddress] = useState('');
//   const PhoneInputComponent = PhoneInput as unknown as React.ComponentType<any>;

//   useEffect(() => {
//     if (id) {
//       const customer = customers.find(c => c.docId === id);
//       if (customer) {
//         setName(customer.name);
//         setPhone(customer.phone);
//         setEmail(customer.email);
//         setAddress(customer.address);
//       }
//     }
//   }, [id, customers]);

//   const submit = async () => {
//     const auth = getAuth();
//     const user = auth.currentUser;

//     if (!user) {
//       Alert.alert("Error", "You must be logged in to save customers.");
//       return;
//     }

//     const normalizedPhone = phone.replace(/\s+/g, "");
//     const normalizedEmail = email.trim();

//     if (!isValidPhone(normalizedPhone)) {
//       Alert.alert("Invalid Input", "Please enter a valid Myanmar phone number.");
//       return;
//     }
//     if (!isValidEmail(normalizedEmail)) {
//       Alert.alert("Invalid Input", "Please enter a valid email address.");
//       return;
//     }

//     try {
//       const customersRef = collection(db, "users", user.uid, "customers");

//       // Duplicate check inside this user's customers only
//       let duplicateRemote = false;
//       const qPhone = query(customersRef, where("phone", "==", normalizedPhone));
//       const snapshotPhone = await getDocs(qPhone);
//       snapshotPhone.forEach(docSnap => {
//         if (!id || docSnap.id !== id) {
//           duplicateRemote = true;
//         }
//       });

//       if (duplicateRemote) {
//         Alert.alert("User Exists", "A customer with the same phone already exists.");
//         return;
//       }

//       if (id) {
//         // Update existing customer
//         await updateCustomer(id, { name, phone: normalizedPhone, email: normalizedEmail, address });
//         Alert.alert("Success", `Customer ${name} updated`);
//       } else {
//         // Add new customer
//         const newId = await addCustomer({
//           name,
//           phone: normalizedPhone,
//           email: normalizedEmail,
//           address,
//         });
//         Alert.alert("Success", `Customer ${name} added`);
//       }

//       if (from === "smart-inbox-form") {
//         router.push({ pathname: "/(tabs)/smart-inbox-form", params: { customerId: id ?? "" } });
//       } else if (from === "reminder-notification-form") {
//         router.push({ pathname: "/(tabs)/reminder-notification-form", params: { customerId: id ?? "" } });
//       } else {
//         router.back();
//       }

//     } catch (error) {
//       console.error("Error adding/updating customer:", error);
//       Alert.alert("Error", "Something went wrong while saving the customer.");
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <View style={styles.headerRow}>
//         <TouchableOpacity style={styles.backButton} onPress={() => router.push('/(tabs)/customer-list')}>
//           <Image source={require('../../assets/images/back.png')} style={styles.backImage} />
//         </TouchableOpacity>
//         <Text style={styles.title}>New Customer</Text>
//       </View>

//       <TextInput placeholder="Name" value={name} onChangeText={setName} style={styles.input} />
//       <PhoneInputComponent
//         defaultValue={phone}
//         defaultCode="MM"
//         style={styles.input}
//         onChangeFormattedText={(text: string) => setPhone(text)}
//       />
//       <TextInput
//         placeholder="Email Address"
//         value={email}
//         onChangeText={setEmail}
//         style={styles.input}
//         keyboardType="email-address"
//       />
//       <TextInput
//         placeholder="Address"
//         value={address}
//         onChangeText={setAddress}
//         style={styles.input}
//         multiline
//       />

//       <TouchableOpacity style={styles.button} onPress={submit}>
//         <Text style={styles.buttonText}>Submit</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 18 },
//   headerRow: { flexDirection: 'row', alignItems: 'stretch', marginBottom: 20, marginTop: 30 },
//   backButton: { padding: 10 },
//   backImage: { width: 24, height: 24, tintColor: '#395886', marginLeft: -10 },
//   title: { fontSize: 30, fontWeight: 'bold', color: '#395886', marginLeft: 10 },
//   input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 10 },
//   button: { backgroundColor: '#395886', padding: 12, borderRadius: 8, alignItems: 'center' },
//   buttonText: { color: 'white', fontWeight: 'bold' },
// });


// accessibility function
// File: app/(tabs)/new-customer.tsx
import { useLocalSearchParams, useRouter } from "expo-router";
import * as Speech from "expo-speech";
import { getAuth } from "firebase/auth";
import { collection, getDocs, query, where } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  AccessibilityInfo,
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import PhoneInput from "react-native-phone-number-input";
import { useAccessibility } from "../../context/accessibility-context";
import { useCustomerContext } from "../../context/customer-context";
import { db } from "../../firebase/firebaseConfig";

/* ---------------------------
   Myanmar Phone Validation
---------------------------- */
const mobileCode = "(09)";
const countryCode = "(\\+?959)";
const ooredoo = "(?:9[987654321]\\d{7})";
const mytel = "(?:6[987654321]\\d{7})";
const telenor = "(?:7[987654321]\\d{7})";
const mpt2 = "2\\d{6,8}";
const mpt3 = "3\\d{7,8}";
const mpt4 = "4\\d{7,8}";
const mpt5 = "5\\d{6}";
const mpt6 = "6\\d{6}";
const mpt7 = "7\\d{7}";
const mpt8 = "8\\d{6,8}";
const mpt9 = "9(?:0|1|9)\\d{5,6}";
const mpt = `(?:${mpt2}|${mpt3}|${mpt4}|${mpt5}|${mpt6}|${mpt7}|${mpt8}|${mpt9})`;
const allOperators = `(${ooredoo}|${telenor}|${mpt}|${mytel})`;
const mmPhoneRegex = new RegExp(`^(${countryCode}|${mobileCode})?${allOperators}$`);

const isValidPhone = (phone: string): boolean =>
  mmPhoneRegex.test(phone.replace(/\s+/g, ""));
const isValidEmail = (email: string) =>
  /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,7}\b/.test(email.trim());

/* ---------------------------
   Component
---------------------------- */
export default function NewCustomer() {
  const { id, from } = useLocalSearchParams<{ id?: string; from?: string }>();
  const { customers, addCustomer, updateCustomer } = useCustomerContext();
  const router = useRouter();
  const { t } = useTranslation();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const PhoneInputComponent = PhoneInput as unknown as React.ComponentType<any>;

  const { highContrast, largeText, voiceFeedback } = useAccessibility();

  useEffect(() => {
    if (id) {
      const customer = customers.find((c) => c.docId === id);
      if (customer) {
        setName(customer.name);
        setPhone(customer.phone);
        setEmail(customer.email);
        setAddress(customer.address);
      }
    }
  }, [id, customers]);

  const speakOrAnnounce = async (message: string) => {
    try {
      const isScreenReaderEnabled =
        await AccessibilityInfo.isScreenReaderEnabled();

      if (voiceFeedback) {
        if (isScreenReaderEnabled) {
          AccessibilityInfo.announceForAccessibility(message);
        } else {
          Speech.speak(message);
        }
      }
    } catch (error) {
      console.log("Accessibility error:", error);
    }
  };

  const submit = async () => {
    const auth = getAuth();
    const user = auth.currentUser;

    if (!user) {
      Alert.alert("Error", "You must be logged in to save customers.");
      return;
    }

    const normalizedPhone = phone.replace(/\s+/g, "");
    const normalizedEmail = email.trim();

    if (!isValidPhone(normalizedPhone)) {
      speakOrAnnounce("Invalid phone number");
      Alert.alert("Invalid Input", "Please enter a valid Myanmar phone number.");
      return;
    }
    if (!isValidEmail(normalizedEmail)) {
      speakOrAnnounce("Invalid email address");
      Alert.alert("Invalid Input", "Please enter a valid email address.");
      return;
    }

    try {
      const customersRef = collection(db, "users", user.uid, "customers");

      // Duplicate check inside this user's customers only
      let duplicateRemote = false;
      const qPhone = query(customersRef, where("phone", "==", normalizedPhone));
      const snapshotPhone = await getDocs(qPhone);
      snapshotPhone.forEach((docSnap) => {
        if (!id || docSnap.id !== id) {
          duplicateRemote = true;
        }
      });

      if (duplicateRemote) {
        speakOrAnnounce("Customer already exists");
        Alert.alert(
          "User Exists",
          "A customer with the same phone already exists."
        );
        return;
      }

      if (id) {
        await updateCustomer(id, {
          name,
          phone: normalizedPhone,
          email: normalizedEmail,
          address,
        });
        speakOrAnnounce(`Customer ${name} updated`);
        Alert.alert("Success", `Customer ${name} updated`);
      } else {
        await addCustomer({
          name,
          phone: normalizedPhone,
          email: normalizedEmail,
          address,
        });
        speakOrAnnounce(`Customer ${name} added`);
        Alert.alert("Success", `Customer ${name} added`);
      }

      if (from === "smart-inbox-form") {
        router.push({
          pathname: "/(tabs)/smart-inbox-form",
          params: { customerId: id ?? "" },
        });
      } else if (from === "reminder-notification-form") {
        router.push({
          pathname: "/(tabs)/reminder-notification-form",
          params: { customerId: id ?? "" },
        });
      } else {
        router.back();
      }
    } catch (error) {
      console.error("Error adding/updating customer:", error);
      speakOrAnnounce("Error saving customer");
      Alert.alert("Error", "Something went wrong while saving the customer.");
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
          onPress={() => {
            speakOrAnnounce("Go back to customer list");
            router.push("/(tabs)/customer-list");
          }}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Go back to customer list"
        >
          <Image
            source={require("../../assets/images/back.png")}
            style={[styles.backImage, highContrast && { tintColor: "#FFD700" }]}
          />
        </TouchableOpacity>
        <Text
          style={[
            styles.title,
            largeText && { fontSize: 36 },
            highContrast && { color: "#fff" },
          ]}
          accessibilityLabel={
            voiceFeedback
              ? id
                ? "Edit customer"
                : "Add new customer"
              : undefined
          }
        >
          {id ? "Edit Customer" : t("New Customer")}
        </Text>
      </View>

      {/* Form */}
      <TextInput
        placeholder={t("Name")}
        value={name}
        onChangeText={setName}
        style={[
          styles.input,
          largeText && { fontSize: 18 },
          highContrast && {
            backgroundColor: "#222",
            color: "#fff",
            borderColor: "#FFD700",
          },
        ]}
        accessibilityLabel="Customer name input"
      />
      <PhoneInputComponent
        defaultValue={phone}
        defaultCode="MM"
        style={[
          styles.input,
          highContrast && {
            backgroundColor: "#222",
            borderColor: "#FFD700",
          },
        ]}
        textInputStyle={[
          largeText && { fontSize: 18 },
          highContrast && { color: "#fff" },
        ]}
        onChangeFormattedText={(text: string) => setPhone(text)}
        accessibilityLabel="Customer phone input"
      />
      <TextInput
        placeholder={t("Email Address")}
        value={email}
        onChangeText={setEmail}
        style={[
          styles.input,
          largeText && { fontSize: 18 },
          highContrast && {
            backgroundColor: "#222",
            color: "#fff",
            borderColor: "#FFD700",
          },
        ]}
        keyboardType="email-address"
        accessibilityLabel="Customer email input"
      />
      <TextInput
        placeholder={t("Address")}
        value={address}
        onChangeText={setAddress}
        style={[
          styles.input,
          largeText && { fontSize: 18 },
          highContrast && {
            backgroundColor: "#222",
            color: "#fff",
            borderColor: "#FFD700",
          },
        ]}
        multiline
        accessibilityLabel="Customer address input"
      />

      {/* Submit */}
      <TouchableOpacity
        style={[
          styles.button,
          highContrast && { backgroundColor: "#FFD700" },
        ]}
        onPress={() => {
          speakOrAnnounce("Submitting customer form");
          submit();
        }}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel="Submit customer form"
      >
        <Text
          style={[
            styles.buttonText,
            largeText && { fontSize: 20 },
            highContrast && { color: "#000" },
          ]}
        >
          {t("SUBMIT")} 
        </Text>
      </TouchableOpacity>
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
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    color: "#333",
  },
  button: {
    backgroundColor: "#395886",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "white", fontWeight: "bold" },
});
