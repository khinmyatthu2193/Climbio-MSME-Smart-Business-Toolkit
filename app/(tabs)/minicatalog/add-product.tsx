// accessibility function
// app/minicatalog/add-product.tsx
// import { Permission, Role } from "appwrite";
// import * as ImagePicker from "expo-image-picker";
// import { Stack, useRouter } from "expo-router";
// import * as Speech from "expo-speech";
// import React, { useState } from "react";
// import {
//   AccessibilityInfo,
//   Alert,
//   Button,
//   Image,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { useAccessibility } from "../../../context/accessibility-context";
// import { databases, ID, storage } from "../../../lib/appwrite";

// // Env
// const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
// const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!;
// const BUCKET_ID = process.env.EXPO_PUBLIC_APPWRITE_BUCKET_ID!;

// // Use ONE source of truth for the owner id (must exist in your collection schema)
// const OWNER_ID = process.env.EXPO_PUBLIC_OWNER_ID || "demo-shop-1";

// export default function AddProductScreen() {
//   const router = useRouter();
//   const { highContrast, largeText, voiceFeedback } = useAccessibility();

//   const [name, setName] = useState("");
//   const [price, setPrice] = useState("");
//   const [description, setDescription] = useState("");
//   const [image, setImage] = useState<any>(null);
//   const [submitting, setSubmitting] = useState(false);

//   const pickImage = async () => {
//     const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();

//     if (voiceFeedback) {
//       if (isScreenReaderEnabled) {
//         AccessibilityInfo.announceForAccessibility("Opening image picker");
//       } else {
//         Speech.speak("Opening image picker");
//       }
//     }

//     const result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       allowsEditing: true,
//       quality: 1,
//     });

//     if (!result.canceled) {
//       setImage(result.assets[0]);
//     }
//   };

//   const handleSubmit = async () => {
//     if (!name || !price || !description) {
//       Alert.alert("Please fill all fields");
//       return;
//     }

//     const numericPrice = Number(price);
//     if (Number.isNaN(numericPrice) || numericPrice < 0) {
//       Alert.alert("Price must be a valid number");
//       return;
//     }

//     setSubmitting(true);
//     try {
//       let imageId = "";

//       if (image) {
//         const file = {
//           uri: image.uri,
//           type: image.mimeType || "image/jpeg",
//           name: image.fileName || `photo_${Date.now()}.jpg`,
//           size: image.fileSize || 1_000_000,
//         };

//         const uploaded = await storage.createFile(
//           BUCKET_ID,
//           ID.unique(),
//           file as any,
//           [Permission.read(Role.any())]
//         );
//         imageId = uploaded.$id;
//       }

//       await databases.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
//         ownerId: OWNER_ID,
//         name: name.trim(),
//         price: numericPrice,
//         description: description.trim(),
//         imageId,
//         createdAt: new Date().toISOString(),
//       });

//       const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();
//       if (voiceFeedback) {
//         if (isScreenReaderEnabled) {
//           AccessibilityInfo.announceForAccessibility("Product added successfully");
//         } else {
//           Speech.speak("Product added successfully");
//         }
//       }

//       Alert.alert("✅ Product added successfully!");
//       setName("");
//       setPrice("");
//       setDescription("");
//       setImage(null);

//       router.replace("/minicatalog/product-list");
//     } catch (err: any) {
//       console.error("Error adding product:", err);
//       Alert.alert("❌ Failed to add product", err?.message || "Unknown error");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <ScrollView
//       contentContainerStyle={[
//         styles.container,
//         highContrast && { backgroundColor: "#000" },
//       ]}
//     >
//       <View style={styles.headerRow}>
//         <TouchableOpacity
//           accessible={true}
//           accessibilityRole="button"
//           accessibilityLabel="Go back to Mini Catalog"
//           style={styles.backButton}
//           onPress={() => router.push("/minicatalog")}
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
//             largeText && { fontSize: 32 },
//             highContrast && { color: "#fff" },
//           ]}
//           accessibilityLabel="Mini Catalog Form"
//         >
//           Mini Catalog Form
//         </Text>
//       </View>
//       <Stack.Screen options={{ title: "Add Product" }} />

//       <Text
//         style={[
//           styles.label,
//           largeText && { fontSize: 20 },
//           highContrast && { color: "#fff" },
//         ]}
//       >
//         Name
//       </Text>
//       <TextInput
//         style={[
//           styles.input,
//           largeText && { fontSize: 20, padding: 14 },
//           highContrast && { backgroundColor: "#111", color: "#fff" },
//         ]}
//         placeholder="Enter product name"
//         placeholderTextColor={highContrast ? "#aaa" : "#888"}
//         value={name}
//         onChangeText={setName}
//         accessible={true}
//         accessibilityLabel="Product name input"
//       />

//       <Text
//         style={[
//           styles.label,
//           largeText && { fontSize: 20 },
//           highContrast && { color: "#fff" },
//         ]}
//       >
//         Price (MMK)
//       </Text>
//       <TextInput
//         style={[
//           styles.input,
//           largeText && { fontSize: 20, padding: 14 },
//           highContrast && { backgroundColor: "#111", color: "#fff" },
//         ]}
//         placeholder="Enter price"
//         placeholderTextColor={highContrast ? "#aaa" : "#888"}
//         value={price}
//         onChangeText={setPrice}
//         keyboardType="numeric"
//         accessible={true}
//         accessibilityLabel="Product price input"
//       />

//       <Text
//         style={[
//           styles.label,
//           largeText && { fontSize: 20 },
//           highContrast && { color: "#fff" },
//         ]}
//       >
//         Description
//       </Text>
//       <TextInput
//         style={[
//           styles.input,
//           { height: 100 },
//           largeText && { fontSize: 20, padding: 14 },
//           highContrast && { backgroundColor: "#111", color: "#fff" },
//         ]}
//         placeholder="Write description..."
//         placeholderTextColor={highContrast ? "#aaa" : "#888"}
//         value={description}
//         onChangeText={setDescription}
//         multiline
//         accessible={true}
//         accessibilityLabel="Product description input"
//       />

//       <View style={{ marginTop: 20 }}>
//         <Button
//           title="Pick Image"
//           color={highContrast ? "#FFD700" : undefined}
//           onPress={pickImage}
//           accessibilityLabel="Pick an image for the product"
//         />
//       </View>

//       {image && (
//         <Text
//           style={[
//             { marginTop: 10, fontStyle: "italic" },
//             highContrast && { color: "#fff" },
//           ]}
//           accessibilityLabel={`Image selected: ${image.fileName || "Unnamed"}`}
//         >
//           ✅ Image selected: {image.fileName || "Unnamed"}
//         </Text>
//       )}

//       <View style={{ marginTop: 20 }}>
//         <Button
//           title={submitting ? "Submitting..." : "Submit Product"}
//           color={highContrast ? "#FFD700" : undefined}
//           onPress={handleSubmit}
//           disabled={submitting}
//           accessibilityLabel="Submit product"
//         />
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { padding: 18, paddingBottom: 100 },
//   label: { fontWeight: "bold", fontSize: 16, marginTop: 20, color: "#395886" },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     padding: 10,
//     marginTop: 5,
//     borderRadius: 8,
//   },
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
//     marginLeft: 20,
//   },
// });
import { ID, Permission, Role } from "appwrite"; // Appwrite SDK (for Storage only)
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import * as Speech from "expo-speech";
import { onAuthStateChanged, User } from "firebase/auth";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  AccessibilityInfo,
  Alert,
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useAccessibility } from "../../../context/accessibility-context";
import { storage } from "../../../lib/appwrite"; // your configured Appwrite Storage client
import { auth, db } from "../../../lib/firebase"; // your configured Firebase app/db

// Function to generate a custom product ID (e.g., A00012)
const generateProductId = () => {
  const timestamp = Date.now();
  return `A${timestamp.toString().slice(-5)}`;
};

// helper: parse non-negative integer (for stock)
const toNonNegativeInt = (v: string) => {
  const n = Number(v);
  if (!Number.isFinite(n) || !Number.isInteger(n) || n < 0) return null;
  return n;
};

export default function AddProductScreen() {
  const router = useRouter();
  const { highContrast, largeText, voiceFeedback } = useAccessibility();

  const [name, setName] = useState("");
  const [capitalPrice, setCapitalPrice] = useState(""); // MMK
  const [profitPercentage, setProfitPercentage] = useState(""); // %
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<any>(null);
  const [submitting, setSubmitting] = useState(false);
  const [finalPrice, setFinalPrice] = useState<number | string>("");
  const [stock, setStock] = useState<string>(""); // ✅ NEW

  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (fbUser) => setUser(fbUser));
    return unsub;
  }, []);

  // Pick an image
  const pickImage = async () => {
    const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();

    if (voiceFeedback) {
      if (isScreenReaderEnabled) AccessibilityInfo.announceForAccessibility("Opening image picker");
      else Speech.speak("Opening image picker");
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) setImage(result.assets[0]);
  };

  // Calculate the final price based on capital price and profit percentage
  const calculateFinalPrice = (capital: string, profitPct: string) => {
    const c = Number(capital);
    const p = Number(profitPct);
    if (!Number.isFinite(c) || c < 0) return "Invalid capital price";
    if (!Number.isFinite(p) || p < 0) return "Invalid profit percentage";
    return c + (c * p) / 100;
  };

  const handleSubmit = async () => {
    if (!name || !capitalPrice || !profitPercentage || !description || !stock) {
      Alert.alert("Please fill all fields");
      return;
    }

    const numericCapitalPrice = Number(capitalPrice);
    const numericProfitPercentage = Number(profitPercentage);
    const stockInt = toNonNegativeInt(stock);

    if (!Number.isFinite(numericCapitalPrice) || numericCapitalPrice < 0) {
      Alert.alert("Capital Price must be a valid number");
      return;
    }
    if (!Number.isFinite(numericProfitPercentage) || numericProfitPercentage < 0) {
      Alert.alert("Profit Percentage must be a valid number");
      return;
    }
    if (stockInt === null) {
      Alert.alert("Stock must be a non-negative integer");
      return;
    }
    if (!user) {
      Alert.alert("User not authenticated!");
      return;
    }

    setSubmitting(true);

    try {
      // 1) Upload image to Appwrite Storage
      let imageId = "";
      let imageUrl = "";

      if (image) {
        const file = {
          uri: image.uri,
          type: image.mimeType || "image/jpeg",
          name: image.fileName || `photo_${Date.now()}.jpg`,
          size: image.fileSize || 1_000_000,
        };

        const uploaded = await storage.createFile(
          process.env.EXPO_PUBLIC_APPWRITE_BUCKET_ID!,
          ID.unique(),
          file as any,
          [Permission.read(Role.any())] // public read for web catalog
        );
        imageId = uploaded.$id;

        imageUrl = `https://nyc.cloud.appwrite.io/v1/storage/buckets/${process.env.EXPO_PUBLIC_APPWRITE_BUCKET_ID!}/files/${imageId}/view?project=${process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!}`;
      }

      // 2) Calculate final price
      const computedFinal =
        numericCapitalPrice + (numericCapitalPrice * numericProfitPercentage) / 100;

      // 3) Create product document in Firestore
      const productId = generateProductId();

      await addDoc(collection(db, "users", user.uid, "products"), {
        productId,
        ownerId: user.uid,
        name: name.trim(),
        capitalPrice: numericCapitalPrice,
        profitPercentage: numericProfitPercentage,
        finalPrice: computedFinal,
        description: description.trim(),
        imageId,
        imageUrl,
        stock: stockInt,          // ✅ NEW: stored as number
        published: true,          // recommended for public catalog rules
        createdAt: serverTimestamp(),
      });

      const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();
      if (voiceFeedback) {
        if (isScreenReaderEnabled)
          AccessibilityInfo.announceForAccessibility("Product added successfully");
        else Speech.speak("Product added successfully");
      }

      Alert.alert("✅ Product added successfully!");

      // reset
      setName("");
      setCapitalPrice("");
      setProfitPercentage("");
      setDescription("");
      setStock("");              // ✅ NEW
      setImage(null);

      router.replace("/minicatalog/product-list");
    } catch (err: any) {
      console.error("Error adding product:", err);
      Alert.alert("❌ Failed to add product", err?.message || "Unknown error");
    } finally {
      setSubmitting(false);
    }
  };

  // Update final price live
  useEffect(() => {
    if (capitalPrice && profitPercentage) {
      setFinalPrice(calculateFinalPrice(capitalPrice, profitPercentage));
    } else {
      setFinalPrice("");
    }
  }, [capitalPrice, profitPercentage]);

  return (
    <ScrollView
      contentContainerStyle={[styles.container, highContrast && { backgroundColor: "#000" }]}
    >
      <Text style={[styles.label, largeText && { fontSize: 20 }, highContrast && { color: "#fff" }]}>
        Product Name
      </Text>
      <TextInput
        placeholder="Enter product name"
        value={name}
        onChangeText={setName}
        style={[
          styles.input,
          largeText && { fontSize: 20, padding: 14 },
          highContrast && { backgroundColor: "#111", color: "#fff" },
        ]}
      />

      <Text style={[styles.label, largeText && { fontSize: 20 }, highContrast && { color: "#fff" }]}>
        Capital Price (MMK)
      </Text>
      <TextInput
        placeholder="Enter capital price"
        value={capitalPrice}
        onChangeText={setCapitalPrice}
        keyboardType="numeric"
        inputMode="numeric"
        style={[
          styles.input,
          largeText && { fontSize: 20, padding: 14 },
          highContrast && { backgroundColor: "#111", color: "#fff" },
        ]}
      />

      <Text style={[styles.label, largeText && { fontSize: 20 }, highContrast && { color: "#fff" }]}>
        Profit Percentage (%)
      </Text>
      <TextInput
        placeholder="Enter profit percentage"
        value={profitPercentage}
        onChangeText={setProfitPercentage}
        keyboardType="numeric"
        inputMode="numeric"
        style={[
          styles.input,
          largeText && { fontSize: 20, padding: 14 },
          highContrast && { backgroundColor: "#111", color: "#fff" },
        ]}
      />

      {/* ✅ NEW: Stock */}
      <Text style={[styles.label, largeText && { fontSize: 20 }, highContrast && { color: "#fff" }]}>
        Stock (units)
      </Text>
      <TextInput
        placeholder="Enter number of items in stock"
        value={stock}
        onChangeText={setStock}
        keyboardType="numeric"
        inputMode="numeric"
        style={[
          styles.input,
          largeText && { fontSize: 20, padding: 14 },
          highContrast && { backgroundColor: "#111", color: "#fff" },
        ]}
      />

      <Text style={[styles.label, largeText && { fontSize: 20 }, highContrast && { color: "#fff" }]}>
        Description
      </Text>
      <TextInput
        placeholder="Enter description"
        value={description}
        onChangeText={setDescription}
        multiline
        style={[
          styles.input,
          { height: 100 },
          largeText && { fontSize: 20, padding: 14 },
          highContrast && { backgroundColor: "#111", color: "#fff" },
        ]}
      />

      <Text style={[styles.label, largeText && { fontSize: 20 }, highContrast && { color: "#fff" }]}>
        Final Price: {finalPrice}
      </Text>

      <View style={{ marginTop: 20 }}>
        <Button title="Pick Image" color={highContrast ? "#FFD700" : undefined} onPress={pickImage} />
      </View>

      {image && (
        <Text style={[{ marginTop: 10, fontStyle: "italic" }, highContrast && { color: "#fff" }]}>
          ✅ Image selected: {image.fileName || "Unnamed"}
        </Text>
      )}

      <View style={{ marginTop: 20 }}>
        <Button
          title={submitting ? "Submitting..." : "Submit Product"}
          onPress={handleSubmit}
          disabled={submitting}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 18, paddingBottom: 100 },
  label: { fontWeight: "bold", fontSize: 16, marginTop: 20, color: "#395886" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginTop: 5,
    borderRadius: 8,
  },
});



