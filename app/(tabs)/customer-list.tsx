// import { useLocalSearchParams, useRouter } from 'expo-router';
// import React, { useState } from 'react';
// import { FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
// import { useCustomerContext } from '../../context/customer-context';

// export default function CustomerList() {
//   const { customers } = useCustomerContext();
//   const { from } = useLocalSearchParams<{ from?: string }>();
//   const [query, setQuery] = useState('');
//   const [sortKey, setSortKey] = useState<'name' | 'date'>('name');
//   const router = useRouter();

//   const filtered = customers.filter(c =>
//     c.name.toLowerCase().includes(query.toLowerCase()) ||
//     c.email.toLowerCase().includes(query.toLowerCase())
//   );

//   const sorted = [...filtered].sort((a, b) =>
//     sortKey === 'name'
//       ? a.name.localeCompare(b.name)
//       : new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
//   );

//   return (
//     <View style={styles.container}>
//       <View style={styles.headerRow}>
//         <TouchableOpacity style={styles.backButton} onPress={() => router.replace('/')}>
//           <Image source={require('../../assets/images/back.png')} style={styles.backImage} />
//         </TouchableOpacity>
//         <Text style={styles.title}>Customers</Text>
//         <TouchableOpacity
//           style={styles.nextButton}
//           onPress={() => router.push('/(tabs)/new-customer')}
//         >
//           <Image
//             source={require('../../assets/images/user-plus.png')}
//             style={styles.backImage}
//           />
//         </TouchableOpacity>
//       </View>

//       <TextInput
//         placeholder="Search by name or email"
//         value={query}
//         onChangeText={setQuery}
//         style={styles.search}
//       />

//       <View style={styles.row}>
//         <TouchableOpacity onPress={() => setSortKey('name')}>
//           <Text style={styles.sort}>Sort A–Z</Text>
//         </TouchableOpacity>
//         <TouchableOpacity onPress={() => setSortKey('date')}>
//           <Image
//             source={require('../../assets/images/calendar.png')}
//             style={styles.backImage}
//           />
//         </TouchableOpacity>
//       </View>

//      <FlatList
//     data={sorted}
//     keyExtractor={(item) => item.id}
//     renderItem={({ item }) => (
//       <TouchableOpacity
//         style={styles.card}
        
//         onPress={() => {
//         const customerData = JSON.stringify(item);

//         if (from === "smart-inbox-form") {
//           router.push({
//             pathname: "/(tabs)/smart-inbox-form",
//             params: { customer: customerData },
//           });
//         } else if (from === "reminder-notification-form") {
//           router.push({
//             pathname: "/(tabs)/reminder-notification-form",
//             params: { customer: customerData },
//           });
//         }
//       }}

//     >
//       <View style={styles.row}>
//         <Image
//           source={require('../../assets/images/user.png')}
//           style={styles.icon}
//         />

//         <Text style={styles.name}>{item.name}</Text>

//         {/* Use a View wrapper for layout instead of nesting TouchableOpacity */}
//         <View style={{ paddingLeft: 10 }}>
//           <TouchableOpacity
//             onPress={() =>
//               router.push({
//                 pathname: '/(tabs)/new-customer',
//                 params: { id: item.docId },
//               })
//             }
//           >
//             <Image
//               source={require('../../assets/images/edit.png')}
//               style={styles.icon}
//             />
//           </TouchableOpacity>
//         </View>
//       </View>

//       <Text style={styles.id}>Customer ID: {item.id}</Text>
//       <Text style={styles.id}>Email: {item.email}</Text>
//       <Text style={styles.id}>Phone: {item.phone}</Text>
//     </TouchableOpacity>
//   )}
// />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 18
//   },
//   headerRow: {
//     flexDirection: 'row',
//     alignItems: 'stretch',
//     marginBottom: 20,
//     marginTop: 30,
//   },
//   backButton: {
//     padding: 10,
//   },
//   backImage: {
//     width: 24,
//     height: 24,
//     tintColor: '#395886',
//     marginLeft: -10,
//   },
//   nextButton: {
//     padding: 10,
//     marginLeft: 120,
//   },
  
//   title: {
//     fontSize: 30,
//     fontWeight: 'bold',
//     color: '#395886',
//     marginLeft: 10,
//   },
//   search: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 8, marginVertical: 10 },
//   row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
//   sort: { fontSize: 16, color: '#395886' },
//   add: { fontSize: 20 },
//   card: {
//     backgroundColor: '#395886',
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 10,
//   },
//   name: { color: 'white', fontSize: 16, fontWeight: 'bold' },
//   id: { color: 'white', fontSize: 14 },
//   icon: {
//     width: 24,
//     height: 24,
//     tintColor: '#ffff',
//     padding: 10,
//   },
// });



// // accessibility function 
// // File: app/(tabs)/customer-list.tsx
// import { useLocalSearchParams, useRouter } from "expo-router";
// import * as Speech from "expo-speech";
// import React, { useState } from "react";
// import { useTranslation } from "react-i18next";
// import {
//   AccessibilityInfo,
//   FlatList,
//   Image,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { useAccessibility } from "../../context/accessibility-context";
// import { useCustomerContext } from "../../context/customer-context";

// export default function CustomerList() {
//   const { customers } = useCustomerContext();
//   //const { from } = useLocalSearchParams<{ from?: string }>();
//   const { from, itemParam } = useLocalSearchParams<{ from?: string; itemParam?: string }>();

//   const [query, setQuery] = useState("");
//   const [sortKey, setSortKey] = useState<"name" | "date">("name");
//   const router = useRouter();
//   const { t } = useTranslation();

//   const { highContrast, largeText, voiceFeedback } = useAccessibility();

//   const filtered = customers.filter(
//     (c) =>
//       c.name.toLowerCase().includes(query.toLowerCase()) ||
//       c.email.toLowerCase().includes(query.toLowerCase())
//   );

//   const sorted = [...filtered].sort((a, b) =>
//     sortKey === "name"
//       ? a.name.localeCompare(b.name)
//       : new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
//   );

//   const handlePress = async (label: string, action: () => void) => {
//     try {
//       const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();

//       if (voiceFeedback) {
//         if (isScreenReaderEnabled) {
//           AccessibilityInfo.announceForAccessibility(label);
//         } else {
//           Speech.speak(label);
//         }
//       }

//       action();
//     } catch (error) {
//       console.log("Accessibility press error:", error);
//       action(); // still perform action even if accessibility fails
//     }
//   };

//   return (
//     <View
//       style={[
//         styles.container,
//         highContrast && { backgroundColor: "#000" },
//       ]}
//     >
//       {/* Header */}
//       <View style={styles.headerRow}>
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() =>
//             handlePress("Go back to home screen", () => router.replace("/"))
//           }
//           accessible={true}
//           accessibilityRole="button"
//           accessibilityLabel="Go back"
//         >
//           <Image
//             source={require("../../assets/images/back.png")}
//             style={[styles.backImage, highContrast && { tintColor: "#FFD700" }]}
//           />
//         </TouchableOpacity>

//         <Text
//           style={[
//             styles.title,
//             largeText && { fontSize: 36 },
//             highContrast && { color: "#fff" },
//           ]}
//           accessibilityLabel={voiceFeedback ? "Customers list" : undefined}
//         >
//           {t("Customers")}
//         </Text>

//         <TouchableOpacity
//           style={styles.nextButton}
//           onPress={() =>
//             handlePress("Add new customer", () =>
//               router.push("/(tabs)/new-customer")
//             )
//           }
//           accessible={true}
//           accessibilityRole="button"
//           accessibilityLabel="Add new customer"
//         >
//           <Image
//             source={require("../../assets/images/user-plus.png")}
//             style={[styles.backImage, highContrast && { tintColor: "#FFD700" }]}
//           />
//         </TouchableOpacity>
//       </View>

//       {/* Search */}
//       <TextInput
//         placeholder={t("Search by name or email")}
//         placeholderTextColor={highContrast ? "#aaa" : "#666"}
//         value={query}
//         onChangeText={setQuery}
//         style={[
//           styles.search,
//           largeText && { fontSize: 18 },
//           highContrast && {
//             backgroundColor: "#222",
//             color: "#fff",
//             borderColor: "#FFD700",
//           },
//         ]}
//         accessibilityLabel="Search customers by name or email"
//       />

//       {/* Sort */}
//       <View style={styles.row}>
//         <TouchableOpacity
//           onPress={() => handlePress("Sort customers by name", () => setSortKey("name"))}
//           accessible={true}
//           accessibilityRole="button"
//           accessibilityLabel="Sort customers A to Z"
//         >
//           <Text
//             style={[
//               styles.sort,
//               largeText && { fontSize: 18 },
//               highContrast && { color: "#FFD700" },
//             ]}
//           >
//             {t("Sort A–Z")}
//           </Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           onPress={() => handlePress("Sort customers by date", () => setSortKey("date"))}
//           accessible={true}
//           accessibilityRole="button"
//           accessibilityLabel="Sort customers by date"
//         >
//           <Image
//             source={require("../../assets/images/calendar.png")}
//             style={[styles.backImage, highContrast && { tintColor: "#FFD700" }]}
//           />
//         </TouchableOpacity>
//       </View>

//       {/* Customer List */}
//       <FlatList
//         data={sorted}
//         keyExtractor={(item) => item.id}
//         renderItem={({ item }) => (
//           <TouchableOpacity
//             style={[
//               styles.card,
//               highContrast && { backgroundColor: "#222" },
//             ]}
//             onPress={() =>
//               handlePress(`Open customer ${item.name}`, () => {
//                 const customerData = JSON.stringify(item);

//                 if (from === "smart-inbox-form") {
//                   router.push({
//                     pathname: "/(tabs)/smart-inbox-form",
//                     params: { 
//                       customer: customerData,
//                       itemParam // ✅ forward existing product selection if any
//                     },
//                   });
                  
//                 }
//               else if (from === "reminder-notification-form") {
//                   router.push({
//                     pathname: "/(tabs)/reminder-notification-form",
//                     params: { customer: customerData },
//                   });
//                 }
//               })
//             }
//             accessible={true}
//             accessibilityRole="button"
//             accessibilityLabel={`Customer ${item.name}, email ${item.email}, phone ${item.phone}`}
//           >
//             <View style={styles.row}>
//               <Image
//                 source={require("../../assets/images/user.png")}
//                 style={[styles.icon, highContrast && { tintColor: "#FFD700" }]}
//               />

//               <Text
//                 style={[
//                   styles.name,
//                   largeText && { fontSize: 20 },
//                   highContrast && { color: "#FFD700" },
//                 ]}
//               >
//                 {item.name}
//               </Text>

//               <View style={{ paddingLeft: 10 }}>
//                 <TouchableOpacity
//                   onPress={() =>
//                     handlePress(`Edit customer ${item.name}`, () =>
//                       router.push({
//                         pathname: "/(tabs)/new-customer",
//                         params: { id: item.docId },
//                       })
//                     )
//                   }
//                   accessible={true}
//                   accessibilityRole="button"
//                   accessibilityLabel={`Edit customer ${item.name}`}
//                 >
//                   <Image
//                     source={require("../../assets/images/edit.png")}
//                     style={[styles.icon, highContrast && { tintColor: "#FFD700" }]}
//                   />
//                 </TouchableOpacity>
//               </View>
//             </View>

//             <Text
//               style={[
//                 styles.id,
//                 largeText && { fontSize: 16 },
//                 highContrast && { color: "#ccc" },
//               ]}
//             >
//               Customer ID: {item.id}
//             </Text>
//             <Text
//               style={[
//                 styles.id,
//                 largeText && { fontSize: 16 },
//                 highContrast && { color: "#ccc" },
//               ]}
//             >
//               Address: {item.address}
//             </Text>
//             <Text
//               style={[
//                 styles.id,
//                 largeText && { fontSize: 16 },
//                 highContrast && { color: "#ccc" },
//               ]}
//             >
//               Email: {item.email}
//             </Text>
//             <Text
//               style={[
//                 styles.id,
//                 largeText && { fontSize: 16 },
//                 highContrast && { color: "#ccc" },
//               ]}
//             >
//               Phone: {item.phone}
//             </Text>
//           </TouchableOpacity>
//         )}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 18 },
//   headerRow: {
//     flexDirection: "row",
//     alignItems: "stretch",
//     marginBottom: 20,
//     marginTop: 30,
//   },
//   backButton: { padding: 10 },
//   backImage: { width: 24, height: 24, tintColor: "#395886", marginLeft: -10 },
//   nextButton: { padding: 10, marginLeft: 120 },
//   title: { fontSize: 30, fontWeight: "bold", color: "#395886", marginLeft: 10 },
//   search: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 8,
//     padding: 8,
//     marginVertical: 10,
//     color: "#333",
//   },
//   row: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 10,
//   },
//   sort: { fontSize: 16, color: "#395886" },
//   card: {
//     backgroundColor: "#395886",
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 10,
//   },
//   name: { color: "white", fontSize: 16, fontWeight: "bold" },
//   id: { color: "white", fontSize: 14 },
//   icon: { width: 24, height: 24, tintColor: "#fff", padding: 10 },
// });



// accessibility function
// File: app/(tabs)/customer-list.tsx
import { useLocalSearchParams, useRouter } from "expo-router";
import * as Speech from "expo-speech";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  AccessibilityInfo,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAccessibility } from "../../context/accessibility-context";
import { useCustomerContext } from "../../context/customer-context";

export default function CustomerList() {
  const { customers } = useCustomerContext();
  const { from, product } = useLocalSearchParams<{ from?: string; product?: string }>();

  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<"name" | "date">("name");
  const router = useRouter();
  const { t } = useTranslation();

  const { highContrast, largeText, voiceFeedback } = useAccessibility();

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.email.toLowerCase().includes(query.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) =>
    sortKey === "name"
      ? a.name.localeCompare(b.name)
      : new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  const handlePress = async (label: string, action: () => void) => {
    try {
      const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();

      if (voiceFeedback) {
        if (isScreenReaderEnabled) {
          AccessibilityInfo.announceForAccessibility(label);
        } else {
          Speech.speak(label);
        }
      }

      action();
    } catch (error) {
      console.log("Accessibility press error:", error);
      action();
    }
  };

  return (
    <View
      style={[
        styles.container,
        highContrast && { backgroundColor: "#000" },
      ]}
    >
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() =>
            handlePress("Go back to home screen", () => router.replace("/"))
          }
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Go back"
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
          accessibilityLabel={voiceFeedback ? "Customers list" : undefined}
        >
          {t("Customers")}
        </Text>

        <TouchableOpacity
          style={styles.nextButton}
          onPress={() =>
            handlePress("Add new customer", () =>
              router.push("/(tabs)/new-customer")
            )
          }
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Add new customer"
        >
          <Image
            source={require("../../assets/images/user-plus.png")}
            style={[styles.backImage, highContrast && { tintColor: "#FFD700" }]}
          />
        </TouchableOpacity>
      </View>

      <TextInput
        placeholder={t("Search by name or email")}
        placeholderTextColor={highContrast ? "#aaa" : "#666"}
        value={query}
        onChangeText={setQuery}
        style={[
          styles.search,
          largeText && { fontSize: 18 },
          highContrast && {
            backgroundColor: "#222",
            color: "#fff",
            borderColor: "#FFD700",
          },
        ]}
        accessibilityLabel="Search customers by name or email"
      />

      <View style={styles.row}>
        <TouchableOpacity
          onPress={() => handlePress("Sort customers by name", () => setSortKey("name"))}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Sort customers A to Z"
        >
          <Text
            style={[
              styles.sort,
              largeText && { fontSize: 18 },
              highContrast && { color: "#FFD700" },
            ]}
          >
            {t("Sort A–Z")}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => handlePress("Sort customers by date", () => setSortKey("date"))}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Sort customers by date"
        >
          <Image
            source={require("../../assets/images/calendar.png")}
            style={[styles.backImage, highContrast && { tintColor: "#FFD700" }]}
          />
        </TouchableOpacity>
      </View>

      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.card,
              highContrast && { backgroundColor: "#222" },
            ]}
            onPress={() =>
              handlePress(`Open customer ${item.name}`, () => {
                const customerData = JSON.stringify(item);

                if (from === "smart-inbox-form") {
                  router.push({
                    pathname: "/(tabs)/smart-inbox-form",
                    params: {
                      customer: customerData,
                      product: product
                    },
                  });

                }
              else if (from === "reminder-notification-form") {
                  router.push({
                    pathname: "/(tabs)/reminder-notification-form",
                    params: { customer: customerData },
                  });
                }
              })
            }
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel={`Customer ${item.name}, email ${item.email}, phone ${item.phone}`}
          >
            <View style={styles.row}>
              <Image
                source={require("../../assets/images/user.png")}
                style={[styles.icon, highContrast && { tintColor: "#FFD700" }]}
              />

              <Text
                style={[
                  styles.name,
                  largeText && { fontSize: 20 },
                  highContrast && { color: "#FFD700" },
                ]}
              >
                {item.name}
              </Text>

              <View style={{ paddingLeft: 10 }}>
                <TouchableOpacity
                  onPress={() =>
                    handlePress(`Edit customer ${item.name}`, () =>
                      router.push({
                        pathname: "/(tabs)/new-customer",
                        params: { id: item.docId },
                      })
                    )
                  }
                  accessible={true}
                  accessibilityRole="button"
                  accessibilityLabel={`Edit customer ${item.name}`}
                >
                  <Image
                    source={require("../../assets/images/edit.png")}
                    style={[styles.icon, highContrast && { tintColor: "#FFD700" }]}
                  />
                </TouchableOpacity>
              </View>
            </View>

            <Text
              style={[
                styles.id,
                largeText && { fontSize: 16 },
                highContrast && { color: "#ccc" },
              ]}
            >
              Customer ID: {item.id}
            </Text>
            <Text
              style={[
                styles.id,
                largeText && { fontSize: 16 },
                highContrast && { color: "#ccc" },
              ]}
            >
              Address: {item.address}
            </Text>
            <Text
              style={[
                styles.id,
                largeText && { fontSize: 16 },
                highContrast && { color: "#ccc" },
              ]}
            >
              Email: {item.email}
            </Text>
            <Text
              style={[
                styles.id,
                largeText && { fontSize: 16 },
                highContrast && { color: "#ccc" },
              ]}
            >
              Phone: {item.phone}
            </Text>
          </TouchableOpacity>
        )}
      />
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
  nextButton: { padding: 10, marginLeft: 120 },
  title: { fontSize: 30, fontWeight: "bold", color: "#395886", marginLeft: 10 },
  search: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 8,
    marginVertical: 10,
    color: "#333",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  sort: { fontSize: 16, color: "#395886" },
  card: {
    backgroundColor: "#395886",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  name: { color: "white", fontSize: 16, fontWeight: "bold" },
  id: { color: "white", fontSize: 14 },
  icon: { width: 24, height: 24, tintColor: "#fff", padding: 10 },
});
