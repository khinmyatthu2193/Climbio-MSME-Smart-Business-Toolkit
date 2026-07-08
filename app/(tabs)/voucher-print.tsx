
// // app/(tabs)/voucher=print.tsx
// import * as Print from "expo-print";
// import { router, useLocalSearchParams } from "expo-router";
// import * as Speech from "expo-speech";
// import { getAuth } from "firebase/auth";
// import { doc, getDoc } from "firebase/firestore";
// import { useEffect, useState } from "react";
// import { AccessibilityInfo, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
// import { useAccessibility } from "../../context/accessibility-context";
// import { db } from "../../firebase/firebaseConfig";

// export default function VoucherPage() {
//   const { id } = useLocalSearchParams<{ id: string }>();
//   const { highContrast, largeText, voiceFeedback } = useAccessibility();

//   const [order, setOrder] = useState<any>(null);

//   // Fetch order
//   useEffect(() => {
//     const fetchOrder = async () => {
//       if (!id) return;
//       try {
//         const userId = getAuth().currentUser?.uid;
//         if (!userId) return;

//         const docRef = doc(db, "users", userId, "orders", id);
//         const snap = await getDoc(docRef);

//         if (snap.exists()) {
//           setOrder({ id: snap.id, ...snap.data() });

//           if (voiceFeedback) {
//             const msg = `Opened voucher for ${snap.data().customerName}`;
//             const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();
//             if (isScreenReaderEnabled) {
//               AccessibilityInfo.announceForAccessibility(msg);
//             } else {
//               Speech.speak(msg);
//             }
//           }
//         } else {
//           console.warn("Order not found!");
//         }
//       } catch (err) {
//         console.error("Failed to fetch order:", err);
//       }
//     };

//     fetchOrder();
//   }, [id]);

//   // Handle Print
//   const handlePrint = async () => {
//     if (!order) return;

//     const html = `
//       <html>
//         <body style="font-family: Arial; padding: 20px;">
//           <h2 style="text-align: center;">Order Voucher</h2>
//           <div style="border:1px solid #ddd; padding: 15px; margin-bottom: 20px;">
//             <p><b>Order ID:</b> #${order.id}</p>
//             <p><b>Customer Name:</b> ${order.customerName}</p>
//             <p><b>Address:</b> ${order.customerAddress}</p>
//             <p><b>Phone Number:</b> ${order.phoneNumber || "-"}</p>
//           </div>

//           <h3>Items in Your Order</h3>
//           <ul>
//             ${
//               order.products
//                 ? order.products
//                     .map(
//                       (p: { price: any; name: any; quantity: any }) =>
//                         `${p.name} x ${p.quantity} = ${p.price} MMK`
//                     )
//                     .join("<br>")
//                 : ""
//             }
//             <br><br>
//             <p><b>Total Price:</b> MMK ${order.totalPrice || 0}</p>
//           </ul>

          
//         </body>
//       </html>
//     `;

//     await Print.printAsync({ html });
//   };

//   if (!order) {
//     return (
//       <View style={styles.center}>
//         <Text style={[styles.loading, highContrast && { color: "#FFD700" }]}>Loading voucher...</Text>
//       </View>
//     );
//   }

//   return (
//     <ScrollView
//       style={[styles.container, highContrast && { backgroundColor: "#000" }]}
//       contentContainerStyle={{ padding: 20 }}
//     >
//       <Text
//         style={[
//           styles.header,
//           highContrast && { color: "#FFD700" },
//           largeText && { fontSize: 26 },
//         ]}
//         accessibilityRole="header"
//       >
//         Order Voucher
//       </Text>

//       <View style={styles.card}>
//         <Text style={styles.label}>Customer Name: {order.customerName}</Text>
//         <Text style={styles.value}>{order.customerName}</Text>
//         <Text style={styles.value}>{order.customerAddress}</Text>
//         <Text style={styles.value}>
//           {order.products
//             ? order.products.map((p: {
//               price: any; name: any; quantity: any; 
//           }) => `${p.name}  x ${p.quantity} = ${p.price} MMK`).join("\n")
//             : ""}
//         </Text>
//         <Text style={styles.value}>
//           Total Price = {order.totalPrice ? `${order.totalPrice} MMK` : ''}
//         </Text>
//         <Text style={styles.value}>{order.status}</Text>
//         <Text style={styles.value}>{order.date}</Text>
//         <Text style={styles.value}>{order.payment}</Text>
//         <Text style={styles.value}>{order.item}</Text>
//         <Text style={styles.label}>Order ID: {order.id}</Text>
//         <Text style={styles.value}>{order.id}</Text>
//       </View>

//       {/* Buttons */}
//       <View style={styles.row}>
//         <TouchableOpacity
//           style={[styles.button, { backgroundColor: "#888" }]}
//           onPress={() => router.back()}
//         >
//           <Text style={styles.buttonText}>Go Back</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={[styles.button, { backgroundColor: "#395886" }]}
//           onPress={handlePrint}
//         >
//           <Text style={styles.buttonText}>Print</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },
//   center: { flex: 1, justifyContent: "center", alignItems: "center" },
//   loading: { fontSize: 18, color: "#395886" },
//   header: { fontSize: 22, fontWeight: "bold", marginBottom: 20, color: "#395886", textAlign: "center" },
//   card: { padding: 15, backgroundColor: "#f2f2f2", borderRadius: 10, marginBottom: 20 },
//   label: { fontSize: 16, fontWeight: "600", marginTop: 10 },
//   value: { fontSize: 16, marginBottom: 5 },
//   row: { flexDirection: "row", justifyContent: "space-between" },
//   button: { flex: 1, marginHorizontal: 5, padding: 12, borderRadius: 8, alignItems: "center" },
//   buttonText: { fontSize: 16, fontWeight: "bold", color: "#fff" },
// });



import * as Print from "expo-print";
import { router, useLocalSearchParams } from "expo-router";
import * as Speech from "expo-speech";
import { getAuth } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  AccessibilityInfo,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAccessibility } from "../../context/accessibility-context";
import { db } from "../../firebase/firebaseConfig";

export default function VoucherPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { highContrast, largeText, voiceFeedback } = useAccessibility();
  const [order, setOrder] = useState<any>(null);

  // Fetch order
  useEffect(() => {
    const fetchOrder = async () => {
      if (!id) return;
      try {
        const userId = getAuth().currentUser?.uid;
        if (!userId) return;

        const docRef = doc(db, "users", userId, "orders", id);
        const snap = await getDoc(docRef);

        if (snap.exists()) {
          setOrder({ id: snap.id, ...snap.data() });

          if (voiceFeedback) {
            const msg = `Opened voucher for ${snap.data().customerName}`;
            const isScreenReaderEnabled =
              await AccessibilityInfo.isScreenReaderEnabled();
            if (isScreenReaderEnabled) {
              AccessibilityInfo.announceForAccessibility(msg);
            } else {
              Speech.speak(msg);
            }
          }
        } else {
          console.warn("Order not found!");
        }
      } catch (err) {
        console.error("Failed to fetch order:", err);
      }
    };

    fetchOrder();
  }, [id]);

  // Handle Print
  const handlePrint = async () => {
    if (!order) return;

    const html = `
      <html>
        <body style="font-family: Arial, sans-serif; padding: 20px; background-color: #f9faff; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; border: 2px solid #395886; border-radius: 10px; padding: 20px;">
            <h2 style="text-align: center; color: #395886;">🧾 Order Voucher</h2>
            
            <div style="border-bottom: 2px solid #395886; margin-bottom: 15px;"></div>
            
            <p><b style="color:#395886;">Order ID:</b> #${order.id}</p>
            <p><b style="color:#395886;">Customer Name:</b> ${order.customerName}</p>
            <p><b style="color:#395886;">Address:</b> ${order.customerAddress}</p>
            <p><b style="color:#395886;">Phone Number:</b> ${order.phoneNumber || "-"}</p>

            <div style="border-bottom: 2px solid #395886; margin: 15px 0;"></div>

            <h3 style="color:#395886;">Items in Your Order</h3>
            <p>
              ${
                order.products
                  ? order.products
                      .map(
                        (p: { price: any; name: any; quantity: any }) =>
                          `${p.name} x ${p.quantity} = ${p.price} MMK`
                      )
                      .join("<br>")
                  : ""
              }
            </p>
            <br>
            <p><b style="color:#395886;">Total Price:</b> MMK ${
              order.totalPrice || 0
            }</p>

            <div style="border-top: 2px solid #395886; margin-top: 20px; padding-top: 10px;">
              <p><b style="color:#395886;">Status:</b> ${order.status}</p>
              <p><b style="color:#395886;">Date:</b> ${order.date}</p>
              <p><b style="color:#395886;">Payment:</b> ${order.payment}</p>
            </div>

            <p style="text-align:center; margin-top: 20px; color: #395886;">
              Thank you for shopping with us 💙
            </p>
          </div>
        </body>
      </html>
    `;

    await Print.printAsync({ html });
  };

  if (!order) {
    return (
      <View style={styles.center}>
        <Text
          style={[styles.loading, highContrast && { color: "#FFD700" }]}
        >
          Loading voucher...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, highContrast && { backgroundColor: "#000" }]}
      contentContainerStyle={{ padding: 20 }}
    >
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
          Voucher
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Order ID</Text>
        <Text style={styles.value}>{order.id}</Text>

        <Text style={styles.label}>Customer Name</Text>
        <Text style={styles.value}>{order.customerName}</Text>

        <Text style={styles.label}>Address</Text>
        <Text style={styles.value}>{order.customerAddress}</Text>

        <Text style={styles.label}>Items in Order</Text>
        <Text style={styles.value}>
          {order.products
            ? order.products
                .map(
                  (p: { price: any; name: any; quantity: any }) =>
                    `${p.name} x ${p.quantity} = ${p.price} MMK`
                )
                .join("\n")
            : ""}
        </Text>

        <Text style={styles.label}>Total Price</Text>
        <Text style={styles.value}>
          {order.totalPrice ? `${order.totalPrice} MMK` : ""}
        </Text>

        <Text style={styles.label}>Status</Text>
        <Text style={styles.value}>{order.status}</Text>

        <Text style={styles.label}>Payment</Text>
        <Text style={styles.value}>{order.payment}</Text>

        <Text style={styles.label}>Date</Text>
        <Text style={styles.value}>{order.date}</Text>
      </View>

      {/* Buttons */}
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#8B9FCB" }]}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>← Go Back</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#395886" }]}
          onPress={handlePrint}
        >
          <Text style={styles.buttonText}>🖨️ Print</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F7FB",
  },
  loading: {
    fontSize: 18,
    color: "#395886",
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    color: "#395886",
    textAlign: "center",
    marginBottom: 20,
  },
  backButton:{
    padding: 10
  },
   backImage: { width: 24, height: 24, tintColor: "#395886" },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#395886",
    shadowColor: "#395886",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#395886",
    marginTop: 10,
  },
  value: {
    fontSize: 15,
    color: "#222",
    marginBottom: 5,
    lineHeight: 22,
   //6 whiteSpace: "pre-line",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 30,
  },
  title: { fontSize: 30, fontWeight: "bold", marginBottom: 12, color: "#395886", marginRight: 140 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  button: {
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
});
