// // accessibility function 
// import { Query } from "appwrite";
// import * as Clipboard from "expo-clipboard";
// import { useRouter } from "expo-router";
// import * as Speech from "expo-speech";
// import React, { useEffect, useState } from "react";
// import {
//   AccessibilityInfo,
//   Alert,
//   FlatList,
//   Image,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { useAccessibility } from "../../../context/accessibility-context";
// import { databases } from "../../../lib/appwrite";

// const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
// const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!;
// const BUCKET_ID = process.env.EXPO_PUBLIC_APPWRITE_BUCKET_ID!;
// const PROJECT_ID = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!;
// const DEMO_OWNER_ID = process.env.EXPO_PUBLIC_OWNER_ID || "demo-shop-1";
// const WEB_CATALOG_BASE = "https://climbio-dc161.web.app/minicatalog";

// const getImageUrl = (imageId: string) =>
//   `https://nyc.cloud.appwrite.io/v1/storage/buckets/${BUCKET_ID}/files/${imageId}/view?project=${PROJECT_ID}`;

// const getMiniCatalogUrl = (ownerId: string) => {
//   return `${WEB_CATALOG_BASE}?ownerId=${ownerId}`;
// };

// export default function ProductListScreen() {
//   const [products, setProducts] = useState<any[]>([]);
//   const router = useRouter();
//   const { highContrast, largeText, voiceFeedback } = useAccessibility();

//   const fetchProducts = async () => {
//     try {
//       const res = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [
//         Query.equal("ownerId", DEMO_OWNER_ID),
//       ]);
//       setProducts(res.documents);
//     } catch (error) {
//       console.error("❌ Failed to fetch products:", error);
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   const copyMiniCatalogLink = async () => {
//     const url = getMiniCatalogUrl(DEMO_OWNER_ID);
//     await Clipboard.setStringAsync(url);

//     if (voiceFeedback) {
//       const isScreenReaderEnabled =
//         await AccessibilityInfo.isScreenReaderEnabled();
//       if (isScreenReaderEnabled) {
//         AccessibilityInfo.announceForAccessibility("Catalog link copied");
//       } else {
//         Speech.speak("Catalog link copied");
//       }
//     }

//     Alert.alert("✅ Link copied!", url);
//   };

//   const renderItem = ({ item }: any) => {
//     const hasImage = !!item.imageId;
//     const imageUrl = hasImage ? getImageUrl(item.imageId) : undefined;

//     return (
//       <View
//         style={[
//           styles.card,
//           highContrast && { backgroundColor: "#000", borderColor: "#FFD700" },
//         ]}
//       >
//         {hasImage ? (
//           <Image
//             source={{ uri: imageUrl }}
//             style={styles.image}
//             accessibilityLabel={`${item.name} product image`}
//             onError={() =>
//               console.log("❌ Failed to load image:", item.imageId)
//             }
//           />
//         ) : (
//           <View
//             style={[
//               styles.image,
//               {
//                 backgroundColor: highContrast ? "#222" : "#eee",
//                 justifyContent: "center",
//                 alignItems: "center",
//               },
//             ]}
//             accessible={true}
//             accessibilityLabel="No product image available"
//           >
//             <Text
//               style={{
//                 color: highContrast ? "#fff" : "#999",
//                 fontSize: largeText ? 16 : 12,
//               }}
//             >
//               No Image
//             </Text>
//           </View>
//         )}
//         <Text
//           style={[
//             styles.name,
//             largeText && { fontSize: 18 },
//             highContrast && { color: "#fff" },
//           ]}
//           accessibilityLabel={`Product name: ${item.name}`}
//         >
//           {item.name}
//         </Text>
//         <Text
//           style={[
//             styles.price,
//             largeText && { fontSize: 16 },
//             highContrast && { color: "#FFD700" },
//           ]}
//           accessibilityLabel={`Price: ${item.price} MMK`}
//         >
//           {item.price} MMK
//         </Text>
//       </View>
//     );
//   };

//   return (
//     <View
//       style={[
//         styles.container,
//         highContrast && { backgroundColor: "#000" },
//       ]}
//     >
//       <View style={styles.headerRow}>
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() => router.push("/minicatalog")}
//           accessible={true}
//           accessibilityRole="button"
//           accessibilityLabel="Go back to Mini Catalog menu"
//         >
//           <Image
//             source={require("../../../assets/images/back.png")}
//             style={[
//               styles.backImage,
//               highContrast && { tintColor: "#FFD700" },
//             ]}
//           />
//         </TouchableOpacity>
//         <Text
//           style={[
//             styles.title,
//             largeText && { fontSize: 34 },
//             highContrast && { color: "#fff" },
//           ]}
//           accessibilityLabel="Mini Catalog product list"
//         >
//           Mini Catalog
//         </Text>
//       </View>

//       <TouchableOpacity
//         onPress={copyMiniCatalogLink}
//         style={[
//           styles.linkBtn,
//           highContrast && { backgroundColor: "#FFD700" },
//         ]}
//         accessible={true}
//         accessibilityRole="button"
//         accessibilityLabel="Create catalog link and copy to clipboard"
//       >
//         <Text
//           style={{
//             color: highContrast ? "#000" : "#fff",
//             fontWeight: "600",
//             fontSize: largeText ? 18 : 14,
//           }}
//         >
//           Create link & Copy
//         </Text>
//       </TouchableOpacity>

//       <FlatList
//         data={products}
//         keyExtractor={(item) => item.$id}
//         renderItem={renderItem}
//         numColumns={2}
//         contentContainerStyle={{ paddingBottom: 100 }}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 18 },
//   linkBtn: {
//     backgroundColor: "#2563eb",
//     paddingVertical: 10,
//     paddingHorizontal: 14,
//     borderRadius: 10,
//     alignSelf: "flex-start",
//     marginBottom: 12,
//   },
//   card: {
//     flex: 1,
//     margin: 8,
//     padding: 8,
//     backgroundColor: "#f9f9f9",
//     borderRadius: 10,
//     alignItems: "center",
//     borderWidth: 1,
//     borderColor: "#ccc",
//   },
//   image: { width: 100, height: 100, borderRadius: 8 },
//   name: { marginTop: 8, fontWeight: "bold", color: "#333" },
//   price: { color: "gray" },
//   backImage: { width: 24, height: 24, tintColor: "#395886" },
//   headerRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 20,
//     marginTop: 30,
//   },
//   backButton: { padding: 10 },
//   title: {
//     fontSize: 30,
//     fontWeight: "bold",
//     marginBottom: 12,
//     color: "#395886",
//     marginLeft: 10,
//   },
// });



// import * as Clipboard from "expo-clipboard";
// import { useLocalSearchParams, useRouter } from "expo-router";
// import * as Speech from "expo-speech";
// import { collection, getDocs, orderBy, query } from "firebase/firestore";
// import React, { useEffect, useState } from "react";
// import { AccessibilityInfo, Alert, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
// import { useAccessibility } from "../../../context/accessibility-context";
// import { auth, db } from "../../../lib/firebase"; // Firebase auth and db

// const BUCKET_ID = process.env.EXPO_PUBLIC_APPWRITE_BUCKET_ID!;
// const PROJECT_ID = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!;

// const getImageUrl = (imageId: string) =>
//   `https://nyc.cloud.appwrite.io/v1/storage/buckets/${BUCKET_ID}/files/${imageId}/view?project=${PROJECT_ID}`;


// const WEB_CATALOG_BASE = "https://climbio-dc161.web.app/minicatalog";
// const getMiniCatalogUrl = (ownerId: string) => `${WEB_CATALOG_BASE}?ownerId=${ownerId}`;

// export default function ProductListScreen() {
//   const [products, setProducts] = useState<any[]>([]);
//   const { ownerId } = useLocalSearchParams<{ ownerId?: string }>();
//   const router = useRouter();
//   const { highContrast, largeText, voiceFeedback } = useAccessibility();

//   const fetchProducts = async () => {
//     try {
//       let targetUid: string | undefined;

//       if (ownerId) {
//         targetUid = ownerId;
//       } else if (auth.currentUser) {
//         targetUid = auth.currentUser.uid;
//       }

//       if (!targetUid) {
//         Alert.alert("❌ No user ID found (login or use link with ownerId)");
//         return;
//       }

//       const q = query(
//         collection(db, "users", targetUid, "products"),
//         orderBy("createdAt", "desc")
//       );
//       const snap = await getDocs(q);

//       if (snap.empty) {
//         console.log("No products found for this user.");
//       }

//       const docs = snap.docs.map((d) => {
//         const data = d.data();
//         // Calculate the final price here
//         const finalPrice = data.capitalPrice + (data.capitalPrice * data.profitPercentage) / 100;
//         return { ...data, finalPrice, $id: d.id };
//       });
//       setProducts(docs as any[]);
//     } catch (error) {
//       console.error("❌ Failed to fetch products:", error);
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   const copyMiniCatalogLink = async () => {
//     const user = auth.currentUser;
//     if (!user) {
//       Alert.alert("❌ User not authenticated");
//       return;
//     }

//     const url = getMiniCatalogUrl(user.uid);
//     await Clipboard.setStringAsync(url);

//     if (voiceFeedback) {
//       const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();
//       if (isScreenReaderEnabled) {
//         AccessibilityInfo.announceForAccessibility("Catalog link copied");
//       } else {
//         Speech.speak("Catalog link copied");
//       }
//     }

//     Alert.alert("✅ Link copied!", url);
//   };

//   // const renderItem = ({ item }: any) => {
//   //   const hasImage = !!item.imageUrl || !!item.imageId;
//   //   const imageUrl = item.imageUrl || (item.imageId ? getImageUrl(item.imageId) : undefined);

//   //   return (
//   //     <View style={[styles.card, highContrast && { backgroundColor: "#000", borderColor: "#FFD700" }]}>
//   //       {hasImage ? (
//   //         <Image source={{ uri: imageUrl }} style={styles.image} accessibilityLabel={`${item.name} product image`} />
//   //       ) : (
//   //         <View
//   //           style={[
//   //             styles.image,
//   //             {
//   //               backgroundColor: highContrast ? "#222" : "#eee",
//   //               justifyContent: "center",
//   //               alignItems: "center",
//   //             },
//   //           ]}
//   //           accessible={true}
//   //           accessibilityLabel="No product image available"
//   //         >
//   //           <Text style={{ color: highContrast ? "#fff" : "#999", fontSize: largeText ? 16 : 12 }}>
//   //             No Image
//   //           </Text>
//   //         </View>
//   //       )}
//   //       <Text style={[styles.name, largeText && { fontSize: 18 }, highContrast && { color: "#fff" }]}>
//   //         {item.name}
//   //       </Text>
//   //       <Text style={[styles.price, largeText && { fontSize: 16 }, highContrast && { color: "#FFD700" }]}>
//   //         {item.finalPrice} MMK
//   //       </Text>
//   //       {/* <TouchableOpacity onPress={() => router.push(`/minicatalog/product/${item.$id}`)}>
//   //         <Text style={[styles.viewDetails, highContrast && { color: "#FFD700" }]}>View Details</Text>
//   //       </TouchableOpacity> */}
//   //     </View>
//   //   );
//   // };

//   const renderItem = ({ item }: any) => {
//   const hasImage = !!item.imageUrl || !!item.imageId;
//   const imageUrl = item.imageUrl || (item.imageId ? getImageUrl(item.imageId) : undefined);
//   const { from, productItemParam } = useLocalSearchParams<{ from?: string; productItemParam?: string }>();
  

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
//     <TouchableOpacity
//       style={[styles.card, highContrast && { backgroundColor: "#000", borderColor: "#FFD700" }]}
//       // onPress={() => {
//       //   const productData = JSON.stringify(item);

//       //   router.push({
//       //     pathname: "/(tabs)/smart-inbox-form",
//       //     params: { product: productData },
//       //   });
//       // }}
//        onPress={() =>
//               handlePress(`Open Mini Catalog ${item.productName}`, () => {
//                 const productData = JSON.stringify(item);

//                 if (from === "smart-inbox-form") {
//                   router.push({
//                     pathname: "/(tabs)/smart-inbox-form",
//                     params: { 
//                       customer: productData,
//                       productItemParam // ✅ forward existing product selection if any
//                     },
//                   });
                  
//                 }
//               else if (from === "reminder-notification-form") {
//                   router.push({
//                     pathname: "/(tabs)/reminder-notification-form",
//                     params: { customer: productData },
//                   });
//                 }
//               })
//             }
//       accessible={true}
//       accessibilityRole="button"
//       accessibilityLabel={`Select product ${item.productName} with price ${item.finalPrice} MMK`}
//     >
//       {hasImage ? (
//         <Image
//           source={{ uri: imageUrl }}
//           style={styles.image}
//           accessibilityLabel={`${item.productName} product image`}
//         />
//       ) : (
//         <View
//           style={[
//             styles.image,
//             {
//               backgroundColor: highContrast ? "#222" : "#eee",
//               justifyContent: "center",
//               alignItems: "center",
//             },
//           ]}
//           accessible={true}
//           accessibilityLabel="No product image available"
//         >
//           <Text
//             style={{
//               color: highContrast ? "#fff" : "#999",
//               fontSize: largeText ? 16 : 12,
//             }}
//           >
//             No Image
//           </Text>
//         </View>
//       )}

//       <Text
//         style={[
//           styles.name,
//           largeText && { fontSize: 18 },
//           highContrast && { color: "#fff" },
//         ]}
//       >
//         {item.name}
//       </Text>
//       <Text
//         style={[
//           styles.price,
//           largeText && { fontSize: 16 },
//           highContrast && { color: "#FFD700" },
//         ]}
//       >
//         {item.finalPrice} MMK
//       </Text>
//     </TouchableOpacity>
//   );
// };


//   return (
//     <View style={[styles.container, highContrast && { backgroundColor: "#000" }]}>
//       <View style={styles.headerRow}>
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() => router.push("/minicatalog")}
//           accessible={true}
//           accessibilityRole="button"
//           accessibilityLabel="Go back to Mini Catalog menu"
//         >
//           <Image source={require("../../../assets/images/back.png")} style={[styles.backImage, highContrast && { tintColor: "#FFD700" }]} />
//         </TouchableOpacity>
//         <Text style={[styles.title, largeText && { fontSize: 34 }, highContrast && { color: "#fff" }]} accessibilityLabel="Mini Catalog product list">
//           Mini Catalog
//         </Text>
//       </View>

//       <TouchableOpacity onPress={copyMiniCatalogLink} style={[styles.linkBtn, highContrast && { backgroundColor: "#FFD700" }]} accessible={true} accessibilityRole="button" accessibilityLabel="Create catalog link and copy to clipboard">
//         <Text style={{ color: highContrast ? "#000" : "#fff", fontWeight: "600", fontSize: largeText ? 18 : 14 }}>Create link & Copy</Text>
//       </TouchableOpacity>

//       <FlatList data={products} keyExtractor={(item) => item.$id} renderItem={renderItem} numColumns={2} contentContainerStyle={{ paddingBottom: 100 }} />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 18 },
//   linkBtn: { backgroundColor: "#2563eb", paddingVertical: 10, paddingHorizontal: 14, borderRadius: 10, alignSelf: "flex-start", marginBottom: 12 },
//   card: { flex: 1, margin: 8, padding: 8, backgroundColor: "#f9f9f9", borderRadius: 10, alignItems: "center", borderWidth: 1, borderColor: "#ccc" },
//   image: { width: 100, height: 100, borderRadius: 8 },
//   name: { marginTop: 8, fontWeight: "bold", color: "#333" },
//   price: { color: "gray" },
//   viewDetails: { color: "#2563eb", textDecorationLine: "underline" },
//   backImage: { width: 24, height: 24, tintColor: "#395886" },
//   headerRow: { flexDirection: "row", alignItems: "center", marginBottom: 20, marginTop: 30 },
//   backButton: { padding: 10 },
//   title: { fontSize: 30, fontWeight: "bold", marginBottom: 12, color: "#395886", marginLeft: 10 },
// });



// // product-list.tsx
// import * as Clipboard from "expo-clipboard";
// import { useLocalSearchParams, useRouter } from "expo-router";
// import * as Speech from "expo-speech";
// import { collection, getDocs, orderBy, query } from "firebase/firestore";
// import React, { useEffect, useState } from "react";
// import { AccessibilityInfo, Alert, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
// import { useAccessibility } from "../../../context/accessibility-context";
// import { auth, db } from "../../../lib/firebase"; // Firebase auth and db

// const BUCKET_ID = process.env.EXPO_PUBLIC_APPWRITE_BUCKET_ID!;
// const PROJECT_ID = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!;

// const getImageUrl = (imageId: string) =>
//   `https://nyc.cloud.appwrite.io/v1/storage/buckets/${BUCKET_ID}/files/${imageId}/view?project=${PROJECT_ID}`;

// const WEB_CATALOG_BASE = "https://climbio-dc161.web.app/minicatalog";
// const getMiniCatalogUrl = (ownerId: string) => `${WEB_CATALOG_BASE}?ownerId=${ownerId}`;

// export default function ProductListScreen() {
//   const [products, setProducts] = useState<any[]>([]);
//   // get all params at top-level (hooks only here)
//   const { ownerId, from, productItemParam } = useLocalSearchParams<{ ownerId?: string; from?: string; productItemParam?: string }>();
//   const router = useRouter();
//   const { highContrast, largeText, voiceFeedback } = useAccessibility();

//   const fetchProducts = async () => {
//     try {
//       let targetUid: string | undefined;

//       if (ownerId) {
//         targetUid = ownerId;
//       } else if (auth.currentUser) {
//         targetUid = auth.currentUser.uid;
//       }

//       if (!targetUid) {
//         Alert.alert("❌ No user ID found (login or use link with ownerId)");
//         return;
//       }

//       const q = query(
//         collection(db, "users", targetUid, "products"),
//         orderBy("createdAt", "desc")
//       );
//       const snap = await getDocs(q);

//       const docs = snap.docs.map((d) => {
//         const data = d.data();
//         const finalPrice = data.capitalPrice + (data.capitalPrice * data.profitPercentage) / 100;
//         return { ...data, finalPrice, $id: d.id };
//       });
//       setProducts(docs as any[]);
//     } catch (error) {
//       console.error("❌ Failed to fetch products:", error);
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   const copyMiniCatalogLink = async () => {
//     const user = auth.currentUser;
//     if (!user) {
//       Alert.alert("❌ User not authenticated");
//       return;
//     }

//     const url = getMiniCatalogUrl(user.uid);
//     await Clipboard.setStringAsync(url);

//     if (voiceFeedback) {
//       const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();
//       if (isScreenReaderEnabled) {
//         AccessibilityInfo.announceForAccessibility("Catalog link copied");
//       } else {
//         Speech.speak("Catalog link copied");
//       }
//     }

//     Alert.alert("✅ Link copied!", url);
//   };

//   // helper to announce + run action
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
//       action();
//     }
//   };

//   const renderItem = ({ item }: any) => {
//     const hasImage = !!item.imageUrl || !!item.imageId;
//     const imageUrl = item.imageUrl || (item.imageId ? getImageUrl(item.imageId) : undefined);

//     return (
//       <TouchableOpacity
//         style={[styles.card, highContrast && { backgroundColor: "#000", borderColor: "#FFD700" }]}
//         onPress={() =>
//           handlePress(`Open Mini Catalog ${item.name}`, () => {
//             const productData = JSON.stringify({
//               name: item.name,
//               price: item.finalPrice,
//               // include extra fields if you need: id: item.$id, imageId: item.imageId etc.
//             });

//             if (from === "smart-inbox-form") {
//               // IMPORTANT: send as `product`, not `customer`
//               router.push({
//                 pathname: "/(tabs)/smart-inbox-form",
//                 params: {
//                   product: productData,
//                   productItemParam // forward if needed
//                 },
//               });
//             } else if (from === "reminder-notification-form") {
//               router.push({
//                 pathname: "/(tabs)/reminder-notification-form",
//                 params: { product: productData },
//               });
//             } else {
//               // default behaviour: still navigate to smart-inbox-form with product
//               router.push({
//                 pathname: "/(tabs)/smart-inbox-form",
//                 params: { product: productData },
//               });
//             }
//           })
//         }
//         accessible={true}
//         accessibilityRole="button"
//         accessibilityLabel={`Select product ${item.name} with price ${item.finalPrice} MMK`}
//       >
//         {hasImage ? (
//           <Image
//             source={{ uri: imageUrl }}
//             style={styles.image}
//             accessibilityLabel={`${item.name} product image`}
//           />
//         ) : (
//           <View
//             style={[
//               styles.image,
//               {
//                 backgroundColor: highContrast ? "#222" : "#eee",
//                 justifyContent: "center",
//                 alignItems: "center",
//               },
//             ]}
//             accessible={true}
//             accessibilityLabel="No product image available"
//           >
//             <Text style={{ color: highContrast ? "#fff" : "#999", fontSize: largeText ? 16 : 12 }}>
//               No Image
//             </Text>
//           </View>
//         )}

//         <Text style={[styles.name, largeText && { fontSize: 18 }, highContrast && { color: "#fff" }]}>
//           {item.name}
//         </Text>
//         <Text style={[styles.price, largeText && { fontSize: 16 }, highContrast && { color: "#FFD700" }]}>
//           {item.finalPrice} MMK
//         </Text>
//       </TouchableOpacity>
//     );
//   };

//   return (
//     <View style={[styles.container, highContrast && { backgroundColor: "#000" }]}>
//       <View style={styles.headerRow}>
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() => router.push("/minicatalog")}
//           accessible={true}
//           accessibilityRole="button"
//           accessibilityLabel="Go back to Mini Catalog menu"
//         >
//           <Image source={require("../../../assets/images/back.png")} style={[styles.backImage, highContrast && { tintColor: "#FFD700" }]} />
//         </TouchableOpacity>
//         <Text style={[styles.title, largeText && { fontSize: 34 }, highContrast && { color: "#fff" }]} accessibilityLabel="Mini Catalog product list">
//           Mini Catalog
//         </Text>
//       </View>

//       <TouchableOpacity onPress={copyMiniCatalogLink} style={[styles.linkBtn, highContrast && { backgroundColor: "#FFD700" }]} accessible={true} accessibilityRole="button" accessibilityLabel="Create catalog link and copy to clipboard">
//         <Text style={{ color: highContrast ? "#000" : "#fff", fontWeight: "600", fontSize: largeText ? 18 : 14 }}>Create link & Copy</Text>
//       </TouchableOpacity>

//       <FlatList data={products} keyExtractor={(item) => item.$id} renderItem={renderItem} numColumns={2} contentContainerStyle={{ paddingBottom: 100 }} />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 18 },
//   linkBtn: { backgroundColor: "#2563eb", paddingVertical: 10, paddingHorizontal: 14, borderRadius: 10, alignSelf: "flex-start", marginBottom: 12 },
//   card: { flex: 1, margin: 8, padding: 8, backgroundColor: "#f9f9f9", borderRadius: 10, alignItems: "center", borderWidth: 1, borderColor: "#ccc" },
//   image: { width: 100, height: 100, borderRadius: 8 },
//   name: { marginTop: 8, fontWeight: "bold", color: "#333" },
//   price: { color: "gray" },
//   viewDetails: { color: "#2563eb", textDecorationLine: "underline" },
//   backImage: { width: 24, height: 24, tintColor: "#395886" },
//   headerRow: { flexDirection: "row", alignItems: "center", marginBottom: 20, marginTop: 30 },
//   backButton: { padding: 10 },
//   title: { fontSize: 30, fontWeight: "bold", marginBottom: 12, color: "#395886", marginLeft: 10 },
// });


// // product-list.tsx
// import * as Clipboard from "expo-clipboard";
// import { useLocalSearchParams, useRouter } from "expo-router";
// import * as Speech from "expo-speech";
// import { collection, getDocs, orderBy, query } from "firebase/firestore";
// import React, { useEffect, useState } from "react";
// import { AccessibilityInfo, Alert, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
// import { useAccessibility } from "../../../context/accessibility-context";
// import { auth, db } from "../../../lib/firebase";

// const BUCKET_ID = process.env.EXPO_PUBLIC_APPWRITE_BUCKET_ID!;
// const PROJECT_ID = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!;

// const getImageUrl = (imageId: string) =>
//   `https://nyc.cloud.appwrite.io/v1/storage/buckets/${BUCKET_ID}/files/${imageId}/view?project=${PROJECT_ID}`;

// const WEB_CATALOG_BASE = "https://climbio-dc161.web.app/minicatalog";
// const getMiniCatalogUrl = (ownerId: string) => `${WEB_CATALOG_BASE}?ownerId=${ownerId}`;

// export default function ProductListScreen() {
//   const [products, setProducts] = useState<any[]>([]);
//   const { ownerId, from, customer } = useLocalSearchParams<{ ownerId?: string; from?: string; customer?: string }>();
//   const router = useRouter();
//   const { highContrast, largeText, voiceFeedback } = useAccessibility();

//   const fetchProducts = async () => {
//     try {
//       let targetUid: string | undefined;

//       if (ownerId) {
//         targetUid = ownerId;
//       } else if (auth.currentUser) {
//         targetUid = auth.currentUser.uid;
//       }

//       if (!targetUid) {
//         Alert.alert("❌ No user ID found (login or use link with ownerId)");
//         return;
//       }

//       const q = query(
//         collection(db, "users", targetUid, "products"),
//         orderBy("createdAt", "desc")
//       );
//       const snap = await getDocs(q);

//       const docs = snap.docs.map((d) => {
//         const data = d.data();
//         const finalPrice = data.capitalPrice + (data.capitalPrice * data.profitPercentage) / 100;
//         return { ...data, finalPrice, $id: d.id };
//       });
//       setProducts(docs as any[]);
//     } catch (error) {
//       console.error("❌ Failed to fetch products:", error);
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   const copyMiniCatalogLink = async () => {
//     const user = auth.currentUser;
//     if (!user) {
//       Alert.alert("❌ User not authenticated");
//       return;
//     }

//     const url = getMiniCatalogUrl(user.uid);
//     await Clipboard.setStringAsync(url);

//     if (voiceFeedback) {
//       const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();
//       if (isScreenReaderEnabled) {
//         AccessibilityInfo.announceForAccessibility("Catalog link copied");
//       } else {
//         Speech.speak("Catalog link copied");
//       }
//     }

//     Alert.alert("✅ Link copied!", url);
//   };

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
//       action();
//     }
//   };

//   const renderItem = ({ item }: any) => {
//     const hasImage = !!item.imageUrl || !!item.imageId;
//     const imageUrl = item.imageUrl || (item.imageId ? getImageUrl(item.imageId) : undefined);

//     return (
//       <TouchableOpacity
//         style={[styles.card, highContrast && { backgroundColor: "#000", borderColor: "#FFD700" }]}
//         onPress={() =>
//           handlePress(`Open Mini Catalog ${item.name}`, () => {
//             const productData = JSON.stringify({
//               name: item.name,
//               price: item.finalPrice,
//             });

//             if (from === "smart-inbox-form") {
//               router.push({
//                 pathname: "/(tabs)/smart-inbox-form",
//                 params: {
//                   product: productData,
//                   customer: customer
//                 },
//               });
//             } else if (from === "reminder-notification-form") {
//               router.push({
//                 pathname: "/(tabs)/reminder-notification-form",
//                 params: {
//                   product: productData,
//                   customer: customer
//                 },
//               });
//             } else {
//               router.push({
//                 pathname: "/(tabs)/smart-inbox-form",
//                 params: {
//                   product: productData,
//                   customer: customer
//                 },
//               });
//             }
//           })
//         }
//         accessible={true}
//         accessibilityRole="button"
//         accessibilityLabel={`Select product ${item.name} with price ${item.finalPrice} MMK`}
//       >
//         {hasImage ? (
//           <Image
//             source={{ uri: imageUrl }}
//             style={styles.image}
//             accessibilityLabel={`${item.name} product image`}
//           />
//         ) : (
//           <View
//             style={[
//               styles.image,
//               {
//                 backgroundColor: highContrast ? "#222" : "#eee",
//                 justifyContent: "center",
//                 alignItems: "center",
//               },
//             ]}
//             accessible={true}
//             accessibilityLabel="No product image available"
//           >
//             <Text style={{ color: highContrast ? "#fff" : "#999", fontSize: largeText ? 16 : 12 }}>
//               No Image
//             </Text>
//           </View>
//         )}

//         <Text style={[styles.name, largeText && { fontSize: 18 }, highContrast && { color: "#fff" }]}>
//           {item.name}
//         </Text>
//         <Text style={[styles.price, largeText && { fontSize: 16 }, highContrast && { color: "#FFD700" }]}>
//           {item.finalPrice} MMK
//         </Text>
//       </TouchableOpacity>
//     );
//   };

//   return (
//     <View style={[styles.container, highContrast && { backgroundColor: "#000" }]}>
//       <View style={styles.headerRow}>
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() => router.push("/minicatalog")}
//           accessible={true}
//           accessibilityRole="button"
//           accessibilityLabel="Go back to Mini Catalog menu"
//         >
//           <Image source={require("../../../assets/images/back.png")} style={[styles.backImage, highContrast && { tintColor: "#FFD700" }]} />
//         </TouchableOpacity>
//         <Text style={[styles.title, largeText && { fontSize: 34 }, highContrast && { color: "#fff" }]} accessibilityLabel="Mini Catalog product list">
//           Mini Catalog
//         </Text>
//       </View>

//       <TouchableOpacity onPress={copyMiniCatalogLink} style={[styles.linkBtn, highContrast && { backgroundColor: "#FFD700" }]} accessible={true} accessibilityRole="button" accessibilityLabel="Create catalog link and copy to clipboard">
//         <Text style={{ color: highContrast ? "#000" : "#fff", fontWeight: "600", fontSize: largeText ? 18 : 14 }}>Create link & Copy</Text>
//       </TouchableOpacity>

//       <FlatList data={products} keyExtractor={(item) => item.$id} renderItem={renderItem} numColumns={2} contentContainerStyle={{ paddingBottom: 100 }} />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 18 },
//   linkBtn: { backgroundColor: "#2563eb", paddingVertical: 10, paddingHorizontal: 14, borderRadius: 10, alignSelf: "flex-start", marginBottom: 12 },
//   card: { flex: 1, margin: 8, padding: 8, backgroundColor: "#f9f9f9", borderRadius: 10, alignItems: "center", borderWidth: 1, borderColor: "#ccc" },
//   image: { width: 100, height: 100, borderRadius: 8 },
//   name: { marginTop: 8, fontWeight: "bold", color: "#333" },
//   price: { color: "gray" },
//   viewDetails: { color: "#2563eb", textDecorationLine: "underline" },
//   backImage: { width: 24, height: 24, tintColor: "#395886" },
//   headerRow: { flexDirection: "row", alignItems: "center", marginBottom: 20, marginTop: 30 },
//   backButton: { padding: 10 },
//   title: { fontSize: 30, fontWeight: "bold", marginBottom: 12, color: "#395886", marginLeft: 10 },
// });


// import * as Clipboard from "expo-clipboard";
// import { useLocalSearchParams, useRouter } from "expo-router";
// import * as Speech from "expo-speech";
// import { collection, getDocs, orderBy, query } from "firebase/firestore";
// import React, { useEffect, useState } from "react";
// import { AccessibilityInfo, Alert, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
// import { useAccessibility } from "../../../context/accessibility-context";
// import { auth, db } from "../../../lib/firebase";

// const BUCKET_ID = process.env.EXPO_PUBLIC_APPWRITE_BUCKET_ID!;
// const PROJECT_ID = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!;

// const getImageUrl = (imageId: string) =>
//   `https://nyc.cloud.appwrite.io/v1/storage/buckets/${BUCKET_ID}/files/${imageId}/view?project=${PROJECT_ID}`;

// const WEB_CATALOG_BASE = "https://climbio-dc161.web.app/minicatalog";
// const getMiniCatalogUrl = (ownerId: string) => `${WEB_CATALOG_BASE}?ownerId=${ownerId}`;

// export default function ProductListScreen() {
//   const [products, setProducts] = useState<any[]>([]);
//   const [selectedProducts, setSelectedProducts] = useState<any[]>([]);
//   const { ownerId, from, customer, selectedProductsParam } = useLocalSearchParams<{
//     ownerId?: string;
//     from?: string;
//     customer?: string;
//     selectedProductsParam?: string;
//   }>();
//   const router = useRouter();
//   const { highContrast, largeText, voiceFeedback } = useAccessibility();

//   useEffect(() => {
//     if (selectedProductsParam) {
//       try {
//         const parsed = JSON.parse(selectedProductsParam);
//         setSelectedProducts(Array.isArray(parsed) ? parsed : []);
//       } catch (e) {
//         console.log("Failed to parse selected products");
//       }
//     }
//   }, [selectedProductsParam]);

//   const fetchProducts = async () => {
//     try {
//       let targetUid: string | undefined;

//       if (ownerId) {
//         targetUid = ownerId;
//       } else if (auth.currentUser) {
//         targetUid = auth.currentUser.uid;
//       }

//       if (!targetUid) {
//         Alert.alert("❌ No user ID found (login or use link with ownerId)");
//         return;
//       }

//       const q = query(
//         collection(db, "users", targetUid, "products"),
//         orderBy("createdAt", "desc")
//       );
//       const snap = await getDocs(q);

//       const docs = snap.docs.map((d) => {
//         const data = d.data();
//         const finalPrice = data.capitalPrice + (data.capitalPrice * data.profitPercentage) / 100;
//         return { ...data, finalPrice, $id: d.id };
//       });
//       setProducts(docs as any[]);
//     } catch (error) {
//       console.error("❌ Failed to fetch products:", error);
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   const copyMiniCatalogLink = async () => {
//     const user = auth.currentUser;
//     if (!user) {
//       Alert.alert("❌ User not authenticated");
//       return;
//     }

//     const url = getMiniCatalogUrl(user.uid);
//     await Clipboard.setStringAsync(url);

//     if (voiceFeedback) {
//       const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();
//       if (isScreenReaderEnabled) {
//         AccessibilityInfo.announceForAccessibility("Catalog link copied");
//       } else {
//         Speech.speak("Catalog link copied");
//       }
//     }

//     Alert.alert("✅ Link copied!", url);
//   };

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
//       action();
//     }
//   };

//   const toggleProductSelection = (item: any) => {
//     const isSelected = selectedProducts.some(p => p.$id === item.$id);

//     if (isSelected) {
//       setSelectedProducts(selectedProducts.filter(p => p.$id !== item.$id));
//     } else {
//       setSelectedProducts([...selectedProducts, {
//         $id: item.$id,
//         name: item.name,
//         price: item.finalPrice,
//       }]);
//     }
//   };

//   const confirmSelection = () => {
//     if (selectedProducts.length === 0) {
//       Alert.alert("No products selected", "Please select at least one product");
//       return;
//     }

//     const productsData = JSON.stringify(selectedProducts);

//     if (from === "smart-inbox-form") {
//       router.push({
//         pathname: "/(tabs)/smart-inbox-form",
//         params: {
//           selectedProducts: productsData,
//           customer: customer
//         },
//       });
//     } else if (from === "reminder-notification-form") {
//       router.push({
//         pathname: "/(tabs)/reminder-notification-form",
//         params: {
//           selectedProducts: productsData,
//           customer: customer
//         },
//       });
//     } else {
//       router.push({
//         pathname: "/(tabs)/smart-inbox-form",
//         params: {
//           selectedProducts: productsData,
//           customer: customer
//         },
//       });
//     }
//   };

//   const renderItem = ({ item }: any) => {
//     const hasImage = !!item.imageUrl || !!item.imageId;
//     const imageUrl = item.imageUrl || (item.imageId ? getImageUrl(item.imageId) : undefined);
//     const isSelected = selectedProducts.some(p => p.$id === item.$id);

//     return (
//       <TouchableOpacity
//         style={[
//           styles.card,
//           highContrast && { backgroundColor: "#000", borderColor: "#FFD700" },
//           isSelected && styles.selectedCard,
//           isSelected && highContrast && { backgroundColor: "#FFD700", borderColor: "#fff" }
//         ]}
//         onPress={() =>
//           handlePress(`${isSelected ? 'Deselect' : 'Select'} product ${item.name}`, () => {
//             toggleProductSelection(item);
//           })
//         }
//         accessible={true}
//         accessibilityRole="button"
//         accessibilityLabel={`${isSelected ? 'Selected' : 'Select'} product ${item.name} with price ${item.finalPrice} MMK`}
//       >
//         {isSelected && (
//           <View style={[styles.checkmark, highContrast && { backgroundColor: "#000" }]}>
//             <Text style={[styles.checkmarkText, highContrast && { color: "#fff" }]}>✓</Text>
//           </View>
//         )}

//         {hasImage ? (
//           <Image
//             source={{ uri: imageUrl }}
//             style={styles.image}
//             accessibilityLabel={`${item.name} product image`}
//           />
//         ) : (
//           <View
//             style={[
//               styles.image,
//               {
//                 backgroundColor: highContrast ? "#222" : "#eee",
//                 justifyContent: "center",
//                 alignItems: "center",
//               },
//             ]}
//             accessible={true}
//             accessibilityLabel="No product image available"
//           >
//             <Text style={{ color: highContrast ? "#fff" : "#999", fontSize: largeText ? 16 : 12 }}>
//               No Image
//             </Text>
//           </View>
//         )}

//         <Text style={[
//           styles.name,
//           largeText && { fontSize: 18 },
//           highContrast && { color: "#fff" },
//           isSelected && highContrast && { color: "#000" }
//         ]}>
//           {item.name}
//         </Text>
//         <Text style={[
//           styles.price,
//           largeText && { fontSize: 16 },
//           highContrast && { color: "#FFD700" },
//           isSelected && highContrast && { color: "#000" }
//         ]}>
//           {item.finalPrice} MMK
//         </Text>
//       </TouchableOpacity>
//     );
//   };

//   return (
//     <View style={[styles.container, highContrast && { backgroundColor: "#000" }]}>
//       <View style={styles.headerRow}>
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() => router.push("/minicatalog")}
//           accessible={true}
//           accessibilityRole="button"
//           accessibilityLabel="Go back to Mini Catalog menu"
//         >
//           <Image source={require("../../../assets/images/back.png")} style={[styles.backImage, highContrast && { tintColor: "#FFD700" }]} />
//         </TouchableOpacity>
//         <Text style={[styles.title, largeText && { fontSize: 34 }, highContrast && { color: "#fff" }]} accessibilityLabel="Mini Catalog product list">
//           Mini Catalog
//         </Text>
//       </View>

//       <View style={styles.topButtonsRow}>
//         <TouchableOpacity
//           onPress={copyMiniCatalogLink}
//           style={[styles.linkBtn, highContrast && { backgroundColor: "#FFD700" }]}
//           accessible={true}
//           accessibilityRole="button"
//           accessibilityLabel="Create catalog link and copy to clipboard"
//         >
//           <Text style={{ color: highContrast ? "#000" : "#fff", fontWeight: "600", fontSize: largeText ? 18 : 14 }}>
//             Create link & Copy
//           </Text>
//         </TouchableOpacity>

//         {selectedProducts.length > 0 && (
//           <TouchableOpacity
//             onPress={confirmSelection}
//             style={[styles.confirmBtn, highContrast && { backgroundColor: "#0f0" }]}
//             accessible={true}
//             accessibilityRole="button"
//             accessibilityLabel={`Confirm selection of ${selectedProducts.length} products`}
//           >
//             <Text style={{ color: highContrast ? "#000" : "#fff", fontWeight: "600", fontSize: largeText ? 18 : 14 }}>
//               Confirm ({selectedProducts.length})
//             </Text>
//           </TouchableOpacity>
//         )}
//       </View>

//       <FlatList
//         data={products}
//         keyExtractor={(item) => item.$id}
//         renderItem={renderItem}
//         numColumns={2}
//         contentContainerStyle={{ paddingBottom: 100 }}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 18 },
//   topButtonsRow: { flexDirection: "row", gap: 10, marginBottom: 12 },
//   linkBtn: {
//     backgroundColor: "#2563eb",
//     paddingVertical: 10,
//     paddingHorizontal: 14,
//     borderRadius: 10,
//     flex: 1,
//     alignItems: "center"
//   },
//   confirmBtn: {
//     backgroundColor: "#10b981",
//     paddingVertical: 10,
//     paddingHorizontal: 14,
//     borderRadius: 10,
//     flex: 1,
//     alignItems: "center"
//   },
//   card: {
//     flex: 1,
//     margin: 8,
//     padding: 8,
//     backgroundColor: "#f9f9f9",
//     borderRadius: 10,
//     alignItems: "center",
//     borderWidth: 1,
//     borderColor: "#ccc",
//     position: "relative"
//   },
//   selectedCard: {
//     backgroundColor: "#e0f2fe",
//     borderColor: "#0284c7",
//     borderWidth: 2,
//   },
//   checkmark: {
//     position: "absolute",
//     top: 8,
//     right: 8,
//     width: 24,
//     height: 24,
//     borderRadius: 12,
//     backgroundColor: "#0284c7",
//     justifyContent: "center",
//     alignItems: "center",
//     zIndex: 1,
//   },
//   checkmarkText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
//   image: { width: 100, height: 100, borderRadius: 8 },
//   name: { marginTop: 8, fontWeight: "bold", color: "#333" },
//   price: { color: "gray" },
//   viewDetails: { color: "#2563eb", textDecorationLine: "underline" },
//   backImage: { width: 24, height: 24, tintColor: "#395886" },
//   headerRow: { flexDirection: "row", alignItems: "center", marginBottom: 20, marginTop: 30 },
//   backButton: { padding: 10 },
//   title: { fontSize: 30, fontWeight: "bold", marginBottom: 12, color: "#395886", marginLeft: 10 },
// });
import * as Clipboard from "expo-clipboard";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as Speech from "expo-speech";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
} from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  AccessibilityInfo,
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAccessibility } from "../../../context/accessibility-context";
import { auth, db } from "../../../lib/firebase";

const BUCKET_ID = process.env.EXPO_PUBLIC_APPWRITE_BUCKET_ID!;
const PROJECT_ID = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!;

const getImageUrl = (imageId: string) =>
  `https://nyc.cloud.appwrite.io/v1/storage/buckets/${BUCKET_ID}/files/${imageId}/view?project=${PROJECT_ID}`;

const WEB_CATALOG_BASE = "https://climbio-dc161.web.app/minicatalog";
const getMiniCatalogUrl = (ownerId: string) => `${WEB_CATALOG_BASE}?ownerId=${ownerId}`;

export default function ProductListScreen() {
  const [products, setProducts] = useState<any[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<any[]>([]);
  const { ownerId, from, customer, selectedProductsParam } =
    useLocalSearchParams<{
      ownerId?: string;
      from?: string;
      customer?: string;
      selectedProductsParam?: string;
    }>();
  const router = useRouter();
  const { highContrast, largeText, voiceFeedback } = useAccessibility();

  // 🔹 Load selected products if coming from another screen
  useEffect(() => {
    if (selectedProductsParam) {
      try {
        const parsed = JSON.parse(selectedProductsParam);
        setSelectedProducts(Array.isArray(parsed) ? parsed : []);
      } catch (e) {
        console.log("Failed to parse selected products");
      }
    }
  }, [selectedProductsParam]);

  // 🔹 Fetch products from Firestore
  const fetchProducts = async () => {
    try {
      let targetUid: string | undefined;
      if (ownerId) targetUid = ownerId;
      else if (auth.currentUser) targetUid = auth.currentUser.uid;

      if (!targetUid) {
        Alert.alert("❌ No user ID found (login or use link with ownerId)");
        return;
      }

      const q = query(
        collection(db, "users", targetUid, "products"),
        orderBy("createdAt", "desc")
      );
      const snap = await getDocs(q);

      const docs = snap.docs.map((d) => {
        const data = d.data();
        const finalPrice =
          data.capitalPrice + (data.capitalPrice * data.profitPercentage) / 100;
        return { ...data, finalPrice, $id: d.id };
      });
      setProducts(docs);
    } catch (error) {
      console.error("❌ Failed to fetch products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // 🔹 Copy Catalog Link
  const copyMiniCatalogLink = async () => {
    const user = auth.currentUser;
    if (!user) {
      Alert.alert("❌ User not authenticated");
      return;
    }

    const url = getMiniCatalogUrl(user.uid);
    await Clipboard.setStringAsync(url);

    if (voiceFeedback) {
      const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();
      if (isScreenReaderEnabled) {
        AccessibilityInfo.announceForAccessibility("Catalog link copied");
      } else {
        Speech.speak("Catalog link copied");
      }
    }

    Alert.alert("✅ Link copied!", url);
  };

  // 🔹 Accessible press wrapper
  const handlePress = async (label: string, action: () => void) => {
    try {
      const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();
      if (voiceFeedback) {
        if (isScreenReaderEnabled)
          AccessibilityInfo.announceForAccessibility(label);
        else Speech.speak(label);
      }
      action();
    } catch {
      action();
    }
  };

  // 🔹 Select / Deselect product
  const toggleProductSelection = (item: any) => {
    const existingIndex = selectedProducts.findIndex((p) => p.$id === item.$id);
    if (existingIndex >= 0) {
      setSelectedProducts(selectedProducts.filter((p) => p.$id !== item.$id));
    } else {
      setSelectedProducts([
        ...selectedProducts,
        { $id: item.$id, name: item.name, price: item.finalPrice, quantity: 1 },
      ]);
    }
  };

  const updateQuantity = (productId: string, quantity: string) => {
    setSelectedProducts(
      selectedProducts.map((p) =>
        p.$id === productId ? { ...p, quantity } : p
      )
    );
  };

  // 🔹 Delete Product (real Firestore delete)
  const handleDelete = (productId: string) => {
    Alert.alert("Delete Product", "Are you sure you want to delete this product?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            const uid = ownerId || auth.currentUser?.uid;
            if (!uid) return Alert.alert("Error", "User not authenticated");

            await deleteDoc(doc(db, "users", uid, "products", productId));
            setProducts((prev) => prev.filter((p) => p.$id !== productId));
            Alert.alert("✅ Product deleted successfully!");
          } catch (e: any) {
            Alert.alert("❌ Failed to delete", e.message);
          }
        },
      },
    ]);
  };

  // 🔹 Edit Product
  const handleEdit = (productId: string) => {
    router.push(`/minicatalog/edit-product?productId=${productId}`);
  };

  // 🔹 Confirm selection
  const confirmSelection = () => {
    if (selectedProducts.length === 0) {
      Alert.alert("No products selected", "Please select at least one product");
      return;
    }

    const productsData = JSON.stringify(selectedProducts);
    const targetPath =
      from === "reminder-notification-form"
        ? "/(tabs)/reminder-notification-form"
        : "/(tabs)/smart-inbox-form";

    router.push({
      pathname: targetPath,
      params: { selectedProducts: productsData, customer },
    });
  };

  // 🔹 Render Product Card
  const renderItem = ({ item }: any) => {
    const hasImage = !!item.imageUrl || !!item.imageId;
    const imageUrl =
      item.imageUrl || (item.imageId ? getImageUrl(item.imageId) : undefined);
    const selectedProduct = selectedProducts.find((p) => p.$id === item.$id);
    const isSelected = !!selectedProduct;

    const isOwnerView = !ownerId || auth.currentUser?.uid === ownerId;

    return (
      <TouchableOpacity
        style={[
          styles.card,
          highContrast && { backgroundColor: "#000", borderColor: "#FFD700" },
          isSelected && styles.selectedCard,
          isSelected &&
            highContrast && { backgroundColor: "#FFD700", borderColor: "#fff" },
        ]}
        onPress={() =>
          handlePress(
            `${isSelected ? "Deselect" : "Select"} product ${item.name}`,
            () => toggleProductSelection(item)
          )
        }
        activeOpacity={0.9}
        accessibilityRole="button"
        accessibilityLabel={`${isSelected ? "Selected" : "Select"} product ${
          item.name
        } with price ${item.finalPrice} MMK`}
      >
        {isSelected && (
          <View
            style={[styles.checkmark, highContrast && { backgroundColor: "#000" }]}
          >
            <Text
              style={[styles.checkmarkText, highContrast && { color: "#fff" }]}
            >
              ✓
            </Text>
          </View>
        )}

        {hasImage ? (
          <Image source={{ uri: imageUrl }} style={styles.image} />
        ) : (
          <View
            style={[
              styles.image,
              {
                backgroundColor: highContrast ? "#222" : "#eee",
                justifyContent: "center",
                alignItems: "center",
              },
            ]}
          >
            <Text
              style={{
                color: highContrast ? "#fff" : "#999",
                fontSize: largeText ? 16 : 12,
              }}
            >
              No Image
            </Text>
          </View>
        )}

        <Text
          style={[
            styles.name,
            largeText && { fontSize: 18 },
            highContrast && { color: "#fff" },
          ]}
        >
          {item.name}
        </Text>

        <Text
          style={[
            styles.price,
            largeText && { fontSize: 16 },
            highContrast && { color: "#FFD700" },
          ]}
        >
          {item.finalPrice} MMK
        </Text>

        {item.stock !== undefined && (
          <Text
            style={{
              color: "#666",
              fontSize: largeText ? 16 : 12,
              marginBottom: 4,
            }}
          >
            Stock: {item.stock}
          </Text>
        )}

        {isSelected && (
          <View style={styles.quantityContainer}>
            <Text style={styles.quantityLabel}>Qty:</Text>
            <TextInput
              style={styles.quantityInput}
              value={selectedProduct.quantity.toString()}
              keyboardType="numeric"
              onChangeText={(text) => updateQuantity(item.$id, text)}
              maxLength={3}
            />
          </View>
        )}

        {isOwnerView && (
          <View style={styles.actionRow}>
            <TouchableOpacity
              onPress={() => handleEdit(item.$id)}
              style={[styles.actionBtn, { backgroundColor: "#3b82f6" }]}
            >
              <Text style={styles.actionText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleDelete(item.$id)}
              style={[styles.actionBtn, { backgroundColor: "#ef4444" }]}
            >
              <Text style={styles.actionText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, highContrast && { backgroundColor: "#000" }]}>
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.push("/minicatalog")}
        >
          <Image
            source={require("../../../assets/images/back.png")}
            style={[styles.backImage, highContrast && { tintColor: "#FFD700" }]}
          />
        </TouchableOpacity>
        <Text
          style={[
            styles.title,
            largeText && { fontSize: 34 },
            highContrast && { color: "#fff" },
          ]}
        >
          Mini Catalog
        </Text>
      </View>

      <View style={styles.topButtonsRow}>
        <TouchableOpacity
          onPress={copyMiniCatalogLink}
          style={[styles.linkBtn, highContrast && { backgroundColor: "#FFD700" }]}
        >
          <Text
            style={{
              color: highContrast ? "#000" : "#fff",
              fontWeight: "600",
              fontSize: largeText ? 18 : 14,
            }}
          >
            Create link & Copy
          </Text>
        </TouchableOpacity>

        {selectedProducts.length > 0 && (
          <TouchableOpacity
            onPress={confirmSelection}
            style={[
              styles.confirmBtn,
              highContrast && { backgroundColor: "#0f0" },
            ]}
          >
            <Text
              style={{
                color: highContrast ? "#000" : "#fff",
                fontWeight: "600",
                fontSize: largeText ? 18 : 14,
              }}
            >
              Confirm ({selectedProducts.length})
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.$id}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 18 },
  topButtonsRow: { flexDirection: "row", gap: 10, marginBottom: 12 },
  linkBtn: {
    backgroundColor: "#2563eb",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    flex: 1,
    alignItems: "center",
  },
  confirmBtn: {
    backgroundColor: "#10b981",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    flex: 1,
    alignItems: "center",
  },
  card: {
    flex: 1,
    margin: 8,
    padding: 8,
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    position: "relative",
  },
  selectedCard: {
    backgroundColor: "#e0f2fe",
    borderColor: "#0284c7",
    borderWidth: 2,
  },
  checkmark: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#0284c7",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },
  checkmarkText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  image: { width: 100, height: 100, borderRadius: 8 },
  name: { marginTop: 8, fontWeight: "bold", color: "#333" },
  price: { color: "gray", marginBottom: 4 },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    gap: 6,
  },
  quantityLabel: { fontSize: 14, fontWeight: "600", color: "#333" },
  quantityInput: {
    borderWidth: 1,
    borderColor: "#0284c7",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    width: 50,
    textAlign: "center",
    fontSize: 14,
    fontWeight: "600",
    backgroundColor: "#fff",
  },
  actionRow: { flexDirection: "row", gap: 8, marginTop: 6 },
  actionBtn: {
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  actionText: { color: "#fff", fontWeight: "600" },
  backImage: { width: 24, height: 24, tintColor: "#395886" },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 30,
  },
  backButton: { padding: 10 },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#395886",
    marginLeft: 10,
  },
});

