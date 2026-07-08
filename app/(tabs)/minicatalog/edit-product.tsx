import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { auth, db } from "../../../lib/firebase";
import { ID, Permission, Role } from "appwrite";
import { storage } from "../../../lib/appwrite";

const BUCKET_ID = process.env.EXPO_PUBLIC_APPWRITE_BUCKET_ID!;
const PROJECT_ID = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!;
const appwriteViewUrl = (fileId: string) =>
  `https://nyc.cloud.appwrite.io/v1/storage/buckets/${BUCKET_ID}/files/${fileId}/view?project=${PROJECT_ID}`;

export default function EditProduct() {
  const router = useRouter();
  const { productId } = useLocalSearchParams<{ productId: string }>();

  const [product, setProduct] = useState<any>(null);
  const [image, setImage] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const uid = auth.currentUser?.uid;
      if (!uid || !productId) return;
      const snap = await getDoc(doc(db, "users", uid, "products", productId));
      if (snap.exists()) {
        const data = snap.data();
        setProduct(data);
        setName(data.name);
        setDescription(data.description);
        setPrice(String(data.finalPrice || ""));
        setStock(String(data.stock || ""));
        setImage(data.imageUrl || null);
      }
    };
    fetchData();
  }, [productId]);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.9,
    });
    if (!result.canceled && result.assets?.length) {
      const asset = result.assets[0];
      const file = {
        uri: asset.uri,
        type: asset.mimeType || "image/jpeg",
        name: asset.fileName || `product_${Date.now()}.jpg`,
        size: asset.fileSize || 1_000_000,
      } as any;
      try {
        const uploaded = await storage.createFile(
          BUCKET_ID,
          ID.unique(),
          file,
          [Permission.read(Role.any())]
        );
        const url = appwriteViewUrl(uploaded.$id);
        setImage(url);
        Alert.alert("✅ Image uploaded successfully!");
      } catch (err: any) {
        Alert.alert("❌ Upload failed", err.message || "Error uploading image");
      }
    }
  };

  const handleSave = async () => {
    const uid = auth.currentUser?.uid;
    if (!uid || !productId) return;
    try {
      await updateDoc(doc(db, "users", uid, "products", productId), {
        name,
        description,
        finalPrice: Number(price),
        stock: Number(stock),
        ...(image ? { imageUrl: image } : {}),
        updatedAt: new Date(),
      });
      Alert.alert("✅ Product updated!");
      router.back();
    } catch (e: any) {
      Alert.alert("❌ Failed to update", e.message);
    }
  };

  if (!product) return <Text style={{ padding: 20 }}>Loading...</Text>;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Edit Product</Text>

      <Button title="Change Image" onPress={pickImage} />
      {image && (
        <Image
          source={{ uri: image }}
          style={{ width: 120, height: 120, marginVertical: 10, borderRadius: 8 }}
        />
      )}

      <TextInput
        placeholder="Product Name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />
      <TextInput
        placeholder="Description"
        style={[styles.input, { height: 100 }]}
        multiline
        value={description}
        onChangeText={setDescription}
      />
      <TextInput
        placeholder="Price"
        keyboardType="numeric"
        style={styles.input}
        value={price}
        onChangeText={setPrice}
      />
      <TextInput
        placeholder="Stock"
        keyboardType="numeric"
        style={styles.input}
        value={stock}
        onChangeText={setStock}
      />
      <Button title="Save Changes" onPress={handleSave} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 18, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 16, color: "#395886" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginVertical: 8,
  },
});
