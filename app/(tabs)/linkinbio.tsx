// import { FontAwesome } from '@expo/vector-icons';
// import * as Clipboard from 'expo-clipboard';
// import * as ImagePicker from 'expo-image-picker';
// import { router } from 'expo-router';
// import React, { useState } from 'react';
// import {
//   Alert,
//   Image,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from 'react-native';

// // ✅ Configure your Firebase-hosted userview page base here or via env
// // Example deployed path: https://climbio-dc161.web.app/link-in-bio-userview
// const WEB_LNB_BASE =
//   process.env.EXPO_PUBLIC_WEB_LNB_BASE ||
//   'https://climbio-dc161.web.app/linkinbio';

// export default function LinkInBio() {
//   const [catalogLink, setCatalogLink] = useState('');
//   const [promoText, setPromoText] = useState('');
//   const [openHours, setOpenHours] = useState('');
//   const [messengerLink, setMessengerLink] = useState('');
//   const [viberLink, setViberLink] = useState('');
//   const [imageUri, setImageUri] = useState<string | null>(null);
//   const [generatedLink, setGeneratedLink] = useState('');

//   const pickImage = async () => {
//     const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
//     if (!permission.granted) {
//       Alert.alert('Permission Required', 'Please allow access to the gallery.');
//       return;
//     }

//     const result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       allowsEditing: true,
//       quality: 1,
//     });

//     if (!result.canceled && result.assets && result.assets.length > 0) {
//       setImageUri(result.assets[0].uri);
//     }
//   };

//   const buildLink = () => {
//     // ⚠️ If imageUri is a local file:// URI, it won’t render on the hosted page.
//     // Use a public URL for the avatar to show on the web page.
//     const params = new URLSearchParams({
//       img: imageUri || '',
//       msg: messengerLink,
//       vib: viberLink,
//       time: openHours,
//       catalog: catalogLink,
//       offer: promoText,
//     });
//     return `${WEB_LNB_BASE}?${params.toString()}`;
//   };

//   const handleGenerateAndCopy = async () => {
//     const link = buildLink();
//     setGeneratedLink(link);
//     try {
//       await Clipboard.setStringAsync(link);
//       Alert.alert('✅ Link copied!', link);
//     } catch (e) {
//       Alert.alert('Copied failed', 'Please try again.');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <View style={styles.headerRow}>
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() => router.replace('/')}
//         >
//           <Image
//             source={require('../../assets/images/back.png')}
//             style={styles.backImage}
//           />
//         </TouchableOpacity>
//         <Text style={styles.title}>Link-In-Bio</Text>
//       </View>

//       <TouchableOpacity onPress={pickImage} style={styles.avatarContainer}>
//         <Image
//           source={
//             imageUri
//               ? { uri: imageUri }
//               : require('../../assets/images/bio.png')
//           }
//           style={styles.avatar}
//         />
//         <FontAwesome name="pencil" size={20} style={styles.pencilIcon} />
//       </TouchableOpacity>

//       {[
//         {
//           icon: require('../../assets/images/messenger.png'),
//           placeholder: 'Messenger Link',
//           value: messengerLink,
//           setter: setMessengerLink,
//         },
//         {
//           icon: require('../../assets/images/telegram.png'),
//           placeholder: 'Telegram Link',
//           value: viberLink,
//           setter: setViberLink,
//         },
//         {
//           icon: require('../../assets/images/clock.png'),
//           placeholder: 'Enter business hours',
//           value: openHours,
//           setter: setOpenHours,
//         },
//         {
//           icon: require('../../assets/images/catalog2.png'),
//           placeholder: 'Catalog URL',
//           value: catalogLink,
//           setter: setCatalogLink,
//         },
//         {
//           icon: require('../../assets/images/promo2.png'),
//           placeholder: 'Offer Text',
//           value: promoText,
//           setter: setPromoText,
//         },
//       ].map((field, i) => (
//         <View key={i} style={styles.linkRow}>
//           <Image source={field.icon} style={styles.iconImage} />
//           <TextInput
//             placeholder={field.placeholder}
//             value={field.value}
//             onChangeText={field.setter}
//             style={styles.input}
//           />
//         </View>
//       ))}

//       {/* 🔗 Create & copy Firebase link */}
//       <TouchableOpacity style={styles.submitBtn} onPress={handleGenerateAndCopy}>
//         <Text style={styles.submitText}>Create link & Copy</Text>
//       </TouchableOpacity>

//       {/* Optional: show the link below */}
//       {generatedLink ? (
//         <View style={styles.linkBox}>
//           <Text selectable style={styles.generatedLink}>
//             {generatedLink}
//           </Text>
//         </View>
//       ) : null}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: '#dbe5f1',
//     alignItems: 'center',
//     paddingVertical: 40,
//     paddingHorizontal: 20,
//     padding: 18,
//   },
//   title: {
//     fontSize: 30,
//     fontWeight: 'bold',
//     marginBottom: 12,
//     color: '#395886',
//     marginRight: 140,
//   },
//   headerRow: {
//     flexDirection: 'row',
//     alignItems: 'stretch',
//     marginBottom: 20,
//     marginTop: 30,
//   },
//   backButton: { padding: 10 },
//   nextButton: {
//     padding: 10,
//     marginLeft: 120,
//   },
//   backImage: {
//     width: 24,
//     height: 24,
//     tintColor: '#395886',
//     marginLeft: -10,
//   },

//   avatarContainer: {
//     alignSelf: 'center',
//     position: 'relative',
//     marginBottom: 15,
//   },
//   avatar: { width: 120, height: 120, borderRadius: 60 },
//   pencilIcon: {
//     position: 'absolute',
//     right: 20,
//     bottom: 10,
//     backgroundColor: '#8aaee0',
//     padding: 5,
//     borderRadius: 20,
//   },
//   linkRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginVertical: 10,
//     gap: 10,
//     borderBottomWidth: 1,
//     borderColor: '#ccc',
//     paddingBottom: 5,
//   },
//   iconImage: { width: 30, height: 30, resizeMode: 'contain' },
//   input: { flex: 1, fontSize: 16, color: '#2f3b62' },
//   submitBtn: {
//     backgroundColor: '#2f3b62',
//     padding: 12,
//     borderRadius: 8,
//     marginTop: 20,
//   },
//   submitText: { color: 'white', textAlign: 'center', fontSize: 16 },
//   linkBox: {
//     backgroundColor: '#fff',
//     padding: 10,
//     marginTop: 20,
//     borderRadius: 8,
//   },
//   generatedLink: { color: 'blue' },
// });


// accessibility function
// File: linkinbio.tsx
// File: linkinbio.tsx
import { FontAwesome } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import * as Speech from "expo-speech";
import { doc, getDoc, setDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  AccessibilityInfo,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAccessibility } from "../../context/accessibility-context";
import { auth, db } from "../../firebase/firebaseConfig";

// ✅ Appwrite
import { ID, Permission, Role } from "appwrite";
import { storage } from "../../lib/appwrite"; // ensure this points to your configured Appwrite client

const BUCKET_ID = process.env.EXPO_PUBLIC_APPWRITE_BUCKET_ID!;
const PROJECT_ID = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!;
const appwriteViewUrl = (fileId: string) =>
  `https://nyc.cloud.appwrite.io/v1/storage/buckets/${BUCKET_ID}/files/${fileId}/view?project=${PROJECT_ID}`;

const WEB_LNB_BASE =
  process.env.EXPO_PUBLIC_WEB_LNB_BASE ||
  "https://climbio-dc161.web.app/linkinbio";

export default function LinkInBio() {
  const { highContrast, largeText, voiceFeedback } = useAccessibility();

  const [profile, setProfile] = useState<any>(null);
  const [catalogLink, setCatalogLink] = useState("");
  const [promoText, setPromoText] = useState("");
  const [openHours, setOpenHours] = useState("");
  const [messengerLink, setMessengerLink] = useState("");
  const [viberLink, setViberLink] = useState("");
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [generatedLink, setGeneratedLink] = useState("");

  // 🧭 Load profile + saved link-in-bio data
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const uid = auth.currentUser?.uid;
        if (!uid) return;

        // Profile
        const snap = await getDoc(doc(db, "users", uid, "profile", uid));
        if (snap.exists()) {
          const p = snap.data();
          setProfile(p);
          if (p.photoURL) setImageUri(p.photoURL);
        }

        // Existing link-in-bio
        const lnbSnap = await getDoc(doc(db, "users", uid, "linkinbio", uid));
        if (lnbSnap.exists()) {
          const d = lnbSnap.data();
          setCatalogLink(d.catalog || "");
          setPromoText(d.offer || "");
          setOpenHours(d.time || "");
          setMessengerLink(d.msg || "");
          setViberLink(d.vib || "");
          if (d.img) setImageUri(d.img);
        }
      } catch (e) {
        console.error("Failed to load link-in-bio:", e);
      }
    };
    fetchProfile();
  }, []);

  // 🖼️ Pick + upload image to Appwrite
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission Required", "Please allow access to the gallery.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.9,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const asset = result.assets[0];
      const file = {
        uri: asset.uri,
        type: asset.mimeType || "image/jpeg",
        name: asset.fileName || `lnb_${Date.now()}.jpg`,
        size: asset.fileSize || 1_000_000,
      } as any;

      try {
        const uploaded = await storage.createFile(
          BUCKET_ID,
          ID.unique(),
          file,
          [Permission.read(Role.any())]
        );
        const publicUrl = appwriteViewUrl(uploaded.$id);
        setImageUri(publicUrl);
        Alert.alert("✅ Image uploaded successfully!");
      } catch (err: any) {
        console.error("Upload failed:", err);
        Alert.alert("❌ Upload failed", err.message || "Unable to upload image.");
      }
    }
  };

  // 🔗 Build link
  const buildLink = () => {
    const params = new URLSearchParams({
      name: profile?.businessName || "",
      tagline: profile?.tagline || "",
      about: profile?.about || "",
      img: imageUri || "",
      msg: messengerLink,
      vib: viberLink,
      time: openHours,
      catalog: catalogLink,
      offer: promoText,
      phone: profile?.phone || "",
      country: profile?.countryName || "",
      city: profile?.city || "",
      website: profile?.website || "",
    });
    return `${WEB_LNB_BASE}?${params.toString()}`;
  };

  // 📎 Generate link + save + copy
  const handleGenerateAndCopy = async () => {
    const uid = auth.currentUser?.uid;
    if (!uid) {
      Alert.alert("Not logged in.");
      return;
    }

    if (!imageUri) {
      Alert.alert("Please upload a cover image first.");
      return;
    }

    const link = buildLink();
    setGeneratedLink(link);

    try {
      await Clipboard.setStringAsync(link);

      await setDoc(
        doc(db, "users", uid, "linkinbio", uid),
        {
          img: imageUri,
          msg: messengerLink,
          vib: viberLink,
          time: openHours,
          catalog: catalogLink,
          offer: promoText,
          generatedLink: link,
          updatedAt: new Date(),
        },
        { merge: true }
      );

      Alert.alert("✅ Link copied!", link);
      if (voiceFeedback) {
        AccessibilityInfo.isScreenReaderEnabled().then((enabled) => {
          if (enabled) {
            AccessibilityInfo.announceForAccessibility("Link copied to clipboard");
          } else {
            Speech.speak("Link copied to clipboard");
          }
        });
      }
    } catch (e) {
      console.error("Copy or save failed:", e);
      Alert.alert("Copy failed", "Please try again.");
    }
  };

  // 🧩 Input fields
  const inputFields = [
    {
      icon: require("../../assets/images/messenger.png"),
      placeholder: "Messenger Link",
      value: messengerLink,
      setter: setMessengerLink,
      label: "Enter Messenger profile link",
    },
    {
      icon: require("../../assets/images/telegram.png"),
      placeholder: "Telegram Link",
      value: viberLink,
      setter: setViberLink,
      label: "Enter Telegram link",
    },
    {
      icon: require("../../assets/images/clock.png"),
      placeholder: "Enter business hours",
      value: openHours,
      setter: setOpenHours,
      label: "Enter business operating hours",
    },
    {
      icon: require("../../assets/images/catalog2.png"),
      placeholder: "Catalog URL",
      value: catalogLink,
      setter: setCatalogLink,
      label: "Enter catalog link",
    },
    {
      icon: require("../../assets/images/promo2.png"),
      placeholder: "Offer Text",
      value: promoText,
      setter: setPromoText,
      label: "Enter promotion or offer text",
    },
  ];

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        highContrast && { backgroundColor: "#000" },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.replace("/")}
          accessibilityRole="button"
          accessibilityLabel="Go back to home"
        >
          <Image
            source={require("../../assets/images/back.png")}
            style={styles.backImage}
          />
        </TouchableOpacity>

        <Text
          style={[
            styles.title,
            largeText && { fontSize: 34 },
            highContrast && { color: "#fff" },
          ]}
          accessibilityLabel="Link in bio"
        >
          Link-In-Bio
        </Text>
      </View>

      {/* Profile image */}
      <TouchableOpacity
        onPress={pickImage}
        style={styles.avatarContainer}
        accessibilityRole="imagebutton"
        accessibilityLabel="Upload or change profile image"
      >
        <Image
          source={
            imageUri
              ? { uri: imageUri }
              : require("../../assets/images/bio.png")
          }
          style={styles.avatar}
        />
        <FontAwesome name="pencil" size={20} style={styles.pencilIcon} />
      </TouchableOpacity>

      {/* Auto-loaded business summary */}
      {profile && (
        <View style={{ alignItems: "center", marginBottom: 15 }}>
          <Text style={[styles.bizName, highContrast && { color: "#fff" }]}>
            {profile.businessName}
          </Text>
          {profile.tagline ? (
            <Text style={[styles.bizTagline, highContrast && { color: "#ccc" }]}>
              {profile.tagline}
            </Text>
          ) : null}
          {profile.about ? (
            <Text
              style={[
                { textAlign: "center", marginTop: 6, color: "#555" },
                highContrast && { color: "#aaa" },
              ]}
            >
              {profile.about}
            </Text>
          ) : null}
        </View>
      )}

      {/* Inputs */}
      {inputFields.map((field, i) => (
        <View key={i} style={styles.linkRow}>
          <Image source={field.icon} style={styles.iconImage} />
          <TextInput
            placeholder={field.placeholder}
            value={field.value}
            onChangeText={field.setter}
            style={[
              styles.input,
              highContrast && { color: "#fff", borderColor: "#fff" },
              largeText && { fontSize: 20 },
            ]}
            accessibilityLabel={field.label}
          />
        </View>
      ))}

      {/* Button */}
      <TouchableOpacity
        style={[styles.submitBtn, highContrast && { backgroundColor: "#FFD700" }]}
        onPress={handleGenerateAndCopy}
        accessibilityRole="button"
        accessibilityLabel="Generate and copy your Link-in-Bio URL"
      >
        <Text
          style={[
            styles.submitText,
            highContrast && { color: "#000" },
            largeText && { fontSize: 20 },
          ]}
        >
          Create link & Copy
        </Text>
      </TouchableOpacity>

      {/* Generated link */}
      {generatedLink ? (
        <View
          style={[
            styles.linkBox,
            highContrast && { backgroundColor: "#333" },
          ]}
        >
          <Text
            selectable
            style={[
              styles.generatedLink,
              highContrast && { color: "#FFD700" },
              largeText && { fontSize: 18 },
            ]}
          >
            {generatedLink}
          </Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

/* ---------------- Styles (unchanged) ---------------- */
const styles = StyleSheet.create({
  container: {
    padding: 18,
    alignItems: "center",
    backgroundColor: "#f2f3f5ff",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 30,
  },
  backButton: { padding: 10 },
  backImage: { width: 24, height: 24, tintColor: "#395886", marginLeft: -10 },
  title: { fontSize: 30, fontWeight: "bold", color: "#395886", marginLeft: 20 },
  avatarContainer: { alignSelf: "center", position: "relative", marginBottom: 15 },
  avatar: { width: 120, height: 120, borderRadius: 60 },
  pencilIcon: {
    position: "absolute",
    right: 20,
    bottom: 10,
    backgroundColor: "#8aaee0",
    padding: 5,
    borderRadius: 20,
  },
  linkRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
    gap: 10,
    borderBottomWidth: 1,
    borderColor: "#ccc",
    paddingBottom: 5,
    width: "100%",
  },
  iconImage: { width: 30, height: 30, resizeMode: "contain" },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#2f3b62",
    borderBottomWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 4,
  },
  submitBtn: {
    backgroundColor: "#2f3b62",
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
    width: "100%",
  },
  submitText: { color: "white", textAlign: "center", fontSize: 16 },
  linkBox: {
    backgroundColor: "#fff",
    padding: 10,
    marginTop: 20,
    borderRadius: 8,
    width: "100%",
  },
  generatedLink: { color: "blue" },
  bizName: { fontSize: 20, fontWeight: "800", color: "#2f3b62" },
  bizTagline: { fontSize: 14, color: "#6b7280", fontStyle: "italic", marginTop: 2 },
});


