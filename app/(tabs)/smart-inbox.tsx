
// // app/(tabs)/smart-inbox.tsx
// import { useRouter } from "expo-router";
// import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
// import React, { useEffect, useState } from "react";
// import { ActivityIndicator, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
// import { auth, db } from "../../firebase/firebaseConfig";

// export default function SmartInboxScreen() {
//   const [orders, setOrders] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const router = useRouter();

//   useEffect(() => {
//     const user = auth.currentUser;
//     if (!user) {
//       console.log("⚠️ No user logged in");
//       setLoading(false);
//       return;
//     }

//     // Listen to this user’s orders
//     const q = query(
//       collection(db, "users", user.uid, "orders"),
//       orderBy("date", "desc")
//     );

//     const unsubscribe = onSnapshot(q, (snapshot) => {
//       const list: any[] = [];
//       snapshot.forEach((doc) => {
//         list.push({ id: doc.id, ...doc.data() });
//       });
//       setOrders(list);
//       setLoading(false);
//     }, (error) => {
//       console.error("🔥 Firestore error:", error);
//       setLoading(false);
//     });

//     return () => unsubscribe();
//   }, []);

//   const renderItem = ({ item }: { item: any }) => (
//     <TouchableOpacity
//       style={styles.card}
//       onPress={() => router.push({ pathname: "/(tabs)/smart-inbox-form", params: { id: item.id } })}
//     >
//       <Text style={styles.customer}>{item.customerName}</Text>
//       <View style={styles.row}><Text>{item.code}</Text><Text>{item.date}</Text></View>
//       <View style={styles.row}><Text>{item.payment}</Text><Text>{item.status}</Text></View>
//       <Text style={styles.item}>{item.item}</Text>
//     </TouchableOpacity>
//   );

//   if (loading) {
//     return (
//       <View style={styles.center}>
//         <ActivityIndicator size="large" />
//         <Text>Loading Smart Inbox...</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <View style={styles.headerRow}>
//         <TouchableOpacity style={styles.backButton} onPress={() => router.replace('/')}>
//           <Image source={require('../../assets/images/back.png')} style={styles.backImage} />
//         </TouchableOpacity>
//         <Text style={styles.title}>Smart Inbox</Text>
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() => router.push("/(tabs)/reminder-notification")}
//         >
//           <Image
//             source={require("../../assets/images/bell.png")}
//             style={styles.backImage}
//           />
//         </TouchableOpacity>
//       </View>

//       {orders.length === 0 ? (
//         <Text>No Smart Inbox orders yet</Text>
//       ) : (
//         <FlatList
//           data={orders}
//           keyExtractor={(item) => item.id}
//           renderItem={renderItem}
//         />
//       )}

//       <TouchableOpacity
//         style={styles.fab}
//         onPress={() => router.push("/(tabs)/smart-inbox-form")}
//       >
//         <Text style={styles.fabText}>＋</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 18 },
//   title: { fontSize: 30, fontWeight: "bold", marginBottom: 12, color: "#395886", marginRight: 140 },
//   card: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     padding: 12,
//     marginBottom: 10,
//     borderRadius: 8,
//     backgroundColor: "#f9f9f9",
//   },
//   customer: { fontWeight: "bold", fontSize: 16 },
//   item: { fontStyle: "italic", marginTop: 4 },
//   row: { flexDirection: "row", justifyContent: "space-between" },
//   fab: {
//     position: "absolute",
//     bottom: 30,
//     right: 30,
//     backgroundColor: "#3b5998",
//     borderRadius: 30,
//     padding: 12,
//     elevation: 4,
//   },
//   fabText: { color: "#fff", fontSize: 20 },
//   backButton: { padding: 10 },
//   backImage: { width: 24, height: 24, tintColor: "#395886" },
//   headerRow: {
//     flexDirection: "row",
//     alignItems: "stretch",
//     marginBottom: 20,
//     marginTop: 30,
//   },
//   center: { flex: 1, justifyContent: "center", alignItems: "center" },
// });



// // app/(tabs)/smart-inbox.tsx
// import { useRouter } from "expo-router";
// import * as Speech from "expo-speech";
// import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
// import React, { useEffect, useState } from "react";
// import { useTranslation } from "react-i18next";
// import {
//   AccessibilityInfo,
//   ActivityIndicator,
//   FlatList,
//   Image,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { useAccessibility } from "../../context/accessibility-context";
// import { auth, db } from "../../firebase/firebaseConfig";

// export default function SmartInboxScreen() {
//   const [orders, setOrders] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const router = useRouter();
//   const { t } = useTranslation();
//   const { highContrast, largeText, voiceFeedback } = useAccessibility();

//   useEffect(() => {
//     const user = auth.currentUser;
//     if (!user) {
//       console.log("⚠️ No user logged in");
//       setLoading(false);
//       return;
//     }

//     const q = query(
//       collection(db, "users", user.uid, "orders"),
//       orderBy("date", "desc")
//     );

//     const unsubscribe = onSnapshot(
//       q,
//       (snapshot) => {
//         const list: any[] = [];
//         snapshot.forEach((doc) => {
//           list.push({ id: doc.id, ...doc.data() });
//         });
//         setOrders(list);
//         setLoading(false);
//       },
//       (error) => {
//         console.error("🔥 Firestore error:", error);
//         setLoading(false);
//       }
//     );

//     return () => unsubscribe();
//   }, []);

//   const handleCardPress = async (item: any) => {
//     try {
//       const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();

//       if (voiceFeedback) {
//          const msg = `${t('Open smart_inbox.open_order')} ${item.customerName}`; 
//         if (isScreenReaderEnabled) {
//           AccessibilityInfo.announceForAccessibility(msg);
//         } else {
//           Speech.speak(msg);
//         }
//       }

//       router.push({ pathname: "/(tabs)/smart-inbox-form", params: { id: item.id } });
//     } catch (error) {
//       console.log("Error in handleCardPress", error);
//       router.push({ pathname: "/(tabs)/smart-inbox-form", params: { id: item.id } });
//     }
//   };

//   const handleFabPress = async () => {
//     try {
//       const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();

//       if (voiceFeedback) {
//         const msg = t("Creating new Smart Inbox order");
//         if (isScreenReaderEnabled) {
//           AccessibilityInfo.announceForAccessibility(msg);
//         } else {
//           Speech.speak(msg);
//         }
//       }

//       router.push("/(tabs)/smart-inbox-form");
//     } catch (error) {
//       console.log("Error in handleFabPress", error);
//       router.push("/(tabs)/smart-inbox-form");
//     }
//   };

//   const renderItem = ({ item }: { item: any }) => (
//     <TouchableOpacity
//       style={[styles.card, highContrast && { backgroundColor: "#000", borderColor: "#FFD700" }]}
//       onPress={() => handleCardPress(item)}
//       accessible={true}
//       accessibilityRole="button"
//       accessibilityLabel={`Order for ${item.customerName}, code ${item.code}, status ${item.status}`}
//     >
//       <Text style={[styles.customer, largeText && { fontSize: 20 }, highContrast && { color: "#fff" }]}>
//         {item.customerName}
//       </Text>
//       <View style={styles.row}>
//         <Text style={highContrast && { color: "#fff" }}>{item.productName}</Text>
//         <Text style={highContrast && { color: "#fff" }}>{item.date}</Text>
//       </View>
//       <View style={styles.row}>
//         <Text style={highContrast && { color: "#fff" }}>{item.payment}</Text>
//         <Text style={highContrast && { color: "#fff" }}>{item.status}</Text>
//       </View>
//       {/* <Text
//         style={[
//           styles.item,
//           largeText && { fontSize: 18 },
//           highContrast && { color: "#fff" },
//         ]}
//       >
//         {item.item}
//       </Text> */}
//     </TouchableOpacity>
//   );

//   if (loading) {
//     return (
//       <View style={styles.center}>
//         <ActivityIndicator size="large" />
//         <Text>{t("Loading Smart Inbox...")}</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={[styles.container, highContrast && { backgroundColor: "#000" }]}>
//       <View style={styles.headerRow}>
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() => router.replace("/")}
//           accessible={true}
//           accessibilityRole="button"
//           accessibilityLabel="Go back to Home"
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
//         >
//          {t("Smart Inbox") }
//         </Text>
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() => router.push("/(tabs)/reminder-notification")}
//           accessible={true}
//           accessibilityRole="button"
//           accessibilityLabel="Open Reminder Notifications"
//         >
//           <Image
//             source={require("../../assets/images/bell.png")}
//             style={[styles.backImage, highContrast && { tintColor: "#FFD700" }]}
//           />
//         </TouchableOpacity>
//       </View>

//       {orders.length === 0 ? (
//         <Text
//           style={[
//             largeText && { fontSize: 18 },
//             highContrast && { color: "#fff" },
//           ]}
//         >
//           {t("No Smart Inbox orders yet")}
//         </Text>
//       ) : (
//         <FlatList data={orders} keyExtractor={(item) => item.id} renderItem={renderItem} />
//       )}

//       <TouchableOpacity
//         style={[styles.fab, highContrast && { backgroundColor: "#FFD700" }]}
//         onPress={handleFabPress}
//         accessible={true}
//         accessibilityRole="button"
//         accessibilityLabel="Create new Smart Inbox order"
//       >
//         <Text style={[styles.fabText, highContrast && { color: "#000" }]}>＋</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 18 },
//   title: {
//     fontSize: 30,
//     fontWeight: "bold",
//     marginBottom: 12,
//     color: "#395886",
//     marginRight: 140,
//   },
//   card: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     padding: 12,
//     marginBottom: 10,
//     borderRadius: 8,
//     backgroundColor: "#f9f9f9",
//   },
//   customer: { fontWeight: "bold", fontSize: 16 },
//   item: { fontStyle: "italic", marginTop: 4 },
//   row: { flexDirection: "row", justifyContent: "space-between" },
//   fab: {
//     position: "absolute",
//     bottom: 30,
//     right: 30,
//     backgroundColor: "#3b5998",
//     borderRadius: 30,
//     padding: 12,
//     elevation: 4,
//   },
//   fabText: { color: "#fff", fontSize: 20 },
//   backButton: { padding: 10 },
//   backImage: { width: 24, height: 24, tintColor: "#395886" },
//   headerRow: {
//     flexDirection: "row",
//     alignItems: "stretch",
//     marginBottom: 20,
//     marginTop: 30,
//   },
//   center: { flex: 1, justifyContent: "center", alignItems: "center" },
// });


import { useRouter } from "expo-router";
import * as Speech from "expo-speech";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  AccessibilityInfo,
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAccessibility } from "../../context/accessibility-context";
import { auth, db } from "../../firebase/firebaseConfig";

export default function SmartInboxScreen() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { t } = useTranslation();
  const { highContrast, largeText, voiceFeedback } = useAccessibility();

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) {
      console.log("⚠️ No user logged in");
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, "users", user.uid, "orders"),
      orderBy("date", "desc")
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: any[] = [];
        snapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() });
        });
        setOrders(list);
        setLoading(false);
      },
      (error) => {
        console.error("🔥 Firestore error:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleCardPress = async (item: any) => {
    try {
      const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();

      if (voiceFeedback) {
         const msg = `${t('Open smart_inbox.open_order')} ${item.customerName}`; 
        if (isScreenReaderEnabled) {
          AccessibilityInfo.announceForAccessibility(msg);
        } else {
          Speech.speak(msg);
        }
      }

      router.push({ pathname: "/(tabs)/smart-inbox-form", params: { id: item.id } });
    } catch (error) {
      console.log("Error in handleCardPress", error);
      router.push({ pathname: "/(tabs)/smart-inbox-form", params: { id: item.id } });
    }
  };

  const handleFabPress = async () => {
    try {
      const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();

      if (voiceFeedback) {
        const msg = t("Creating new Smart Inbox order");
        if (isScreenReaderEnabled) {
          AccessibilityInfo.announceForAccessibility(msg);
        } else {
          Speech.speak(msg);
        }
      }

      router.push("/(tabs)/smart-inbox-form");
    } catch (error) {
      console.log("Error in handleFabPress", error);
      router.push("/(tabs)/smart-inbox-form");
    }
  };

  const formatProducts = (products: any[]) => {
    if (!products || !Array.isArray(products)) return '';
    
    return products.map(p => `${p.name} x ${p.quantity || 1} = ${p.price} MMK`).join('\n');
  };

  const renderItem = ({ item }: { item: any }) => {
    const productsDisplay = item.products && Array.isArray(item.products) 
      ? formatProducts(item.products)
      : item.productName || '';

    return (
      <TouchableOpacity
        style={[styles.card, highContrast && { backgroundColor: "#000", borderColor: "#FFD700" }]}
        onPress={() => handleCardPress(item)}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel={`Order for ${item.customerName}, products ${productsDisplay}, status ${item.status}`}
      >
        <Text style={[styles.customer, largeText && { fontSize: 20 }, highContrast && { color: "#fff" }]}>
          {item.customerName}
        </Text>
        
        {productsDisplay && (
          <Text style={[styles.products, largeText && { fontSize: 16 }, highContrast && { color: "#FFD700" }]}>
            {productsDisplay}
          </Text>
        )}
        
        <View style={styles.row}>
          <Text style={[styles.infoText, highContrast && { color: "#fff" }]}>
            Total Price = {item.totalPrice ? `${item.totalPrice} MMK` : ''}
          </Text>
          <Text style={[styles.infoText, highContrast && { color: "#fff" }]}>
            {item.date}
          </Text>
        </View>
        
        <View style={styles.row}>
          <Text style={[
            styles.badge, 
            item.payment === 'Paid' ? styles.paidBadge : styles.unpaidBadge,
            highContrast && { borderColor: "#FFD700" }
          ]}>
            {item.payment}
          </Text>
          <Text style={[styles.statusText, highContrast && { color: "#0f0" }]}>
            {item.status}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>{t("Loading Smart Inbox...")}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, highContrast && { backgroundColor: "#000" }]}>
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.replace("/")}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Go back to Home"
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
        >
         {t("Smart Inbox") }
        </Text>
        

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.push("/(tabs)/reminder-notification")}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Open Reminder Notifications"
        >
          <Image
            source={require("../../assets/images/bell.png")}
            style={[styles.backImage, highContrast && { tintColor: "#FFD700" }]}
          />
        </TouchableOpacity>
      </View>

      {orders.length === 0 ? (
        <Text
          style={[
            largeText && { fontSize: 18 },
            highContrast && { color: "#fff" },
          ]}
        >
          {t("No Smart Inbox orders yet")}
        </Text>
      ) : (
        <FlatList data={orders} keyExtractor={(item) => item.id} renderItem={renderItem} />
      )}

      <TouchableOpacity
        style={[styles.fab, highContrast && { backgroundColor: "#FFD700" }]}
        onPress={handleFabPress}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel="Create new Smart Inbox order"
      >
        <Text style={[styles.fabText, highContrast && { color: "#000" }]}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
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
    backgroundColor: "#f9f9f9",
  },
  customer: { 
    fontWeight: "bold", 
    fontSize: 16,
    marginBottom: 6,
  },
  products: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2563eb',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#666',
  },
  item: { fontStyle: "italic", marginTop: 4 },
  row: { 
    flexDirection: "row", 
    justifyContent: "space-between",
    marginTop: 4,
  },
  badge: {
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
    overflow: 'hidden',
  },
  paidBadge: {
    color: '#10b981',
    borderColor: '#10b981',
    backgroundColor: '#d1fae5',
  },
  unpaidBadge: {
    color: '#ef4444',
    borderColor: '#ef4444',
    backgroundColor: '#fee2e2',
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#10b981',
  },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 30,
    backgroundColor: "#3b5998",
    borderRadius: 30,
    padding: 12,
    elevation: 4,
  },
  fabText: { color: "#fff", fontSize: 20 },
  backButton: { padding: 10 },
  backImage: { width: 24, height: 24, tintColor: "#395886" },
  headerRow: {
    flexDirection: "row",
    alignItems: "stretch",
    marginBottom: 20,
    marginTop: 30,
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
