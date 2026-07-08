 // app/auth/profile-setup.tsx
import { Ionicons } from "@expo/vector-icons";
import { ID, Permission, Role } from "appwrite";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { updateProfile } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { auth, db } from "../../firebase/firebaseConfig";
import { storage } from "../../lib/appwrite"; // Appwrite storage instance

// ---- Country code helper ----
const NAME_TO_ISO2: Record<string, string> = {
  MYANMAR: "MM",
  BURMA: "MM",
  "UNITED STATES": "US",
  USA: "US",
  "UNITED KINGDOM": "GB",
  UK: "GB",
  THAILAND: "TH",
  SINGAPORE: "SG",
  MALAYSIA: "MY",
  INDIA: "IN",
  CHINA: "CN",
  JAPAN: "JP",
  "SOUTH KOREA": "KR",
  KOREA: "KR",
  AUSTRALIA: "AU",
  CANADA: "CA",
  GERMANY: "DE",
  FRANCE: "FR",
  SPAIN: "ES",
  ITALY: "IT",
  INDONESIA: "ID",
  VIETNAM: "VN",
  PHILIPPINES: "PH",
  CAMBODIA: "KH",
  LAOS: "LA",
  NEPAL: "NP",
};
const deriveCountryCode = (input?: string | null) => {
  if (!input) return null;
  const s = input.trim().toUpperCase();
  if (/^[A-Z]{2}$/.test(s)) return s;
  return NAME_TO_ISO2[s] ?? null;
};

// ---- Appwrite helpers ----
const bucketId = process.env.EXPO_PUBLIC_APPWRITE_BUCKET_ID!;
const projectId = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!;
const appwriteFileView = (fileId: string) =>
  `https://nyc.cloud.appwrite.io/v1/storage/buckets/${bucketId}/files/${fileId}/view?project=${projectId}`;

export default function ProfileSetup() {
  const router = useRouter();
  const currentEmail = useMemo(() => auth.currentUser?.email ?? "", []);

  // ---- states ----
  const [businessName, setBusinessName] = useState("");
  const [tagline, setTagline] = useState("");
  const [about, setAbout] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [website, setWebsite] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [instagram, setInstagram] = useState("");
  const [facebook, setFacebook] = useState("");
  const [currency, setCurrency] = useState("MMK");
  const [language, setLanguage] = useState("en");
  const [timeZone] = useState(Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Yangon");
  const [showEmail, setShowEmail] = useState(true);
  const [showPhone, setShowPhone] = useState(true);

  // Avatar
  const [avatarLocalUri, setAvatarLocalUri] = useState<string | null>(null);
  const [avatarRemoteUrl, setAvatarRemoteUrl] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  // ---- Fetch existing profile ----
  useEffect(() => {
    const loadProfile = async () => {
      const u = auth.currentUser;
      if (!u) return;
      try {
        const docRef = doc(db, "users", u.uid, "profile", u.uid);
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          const p = snap.data();
          setBusinessName(p.businessName || "");
          setTagline(p.tagline || "");
          setAbout(p.about || "");
          setPhone(p.phone || "");
          setWhatsapp(p.whatsapp || "");
          setWebsite(p.website || "");
          setCountry(p.countryName || "");
          setCity(p.city || "");
          setAddressLine(p.addressLine || "");
          setInstagram(p.instagram || "");
          setFacebook(p.facebook || "");
          setCurrency(p.currency || "MMK");
          setLanguage(p.language || "en");
          setAvatarRemoteUrl(p.photoURL || null);
          setShowEmail(p.visibility?.showEmail ?? true);
          setShowPhone(p.visibility?.showPhone ?? true);
        }
      } catch (err) {
        console.error("Failed to load profile:", err);
      }
    };
    loadProfile();
  }, []);

  // ---- Pick image ----
  const pickAvatar = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.9,
    });
    if (!res.canceled && res.assets?.length) setAvatarLocalUri(res.assets[0].uri);
  };

  const uploadAvatarToAppwrite = async (uri: string): Promise<string> => {
    const file = {
      uri,
      type: "image/jpeg",
      name: `avatar_${Date.now()}.jpg`,
      size: 1_000_000,
    } as any;
    const uploaded = await storage.createFile(bucketId, ID.unique(), file, [Permission.read(Role.any())]);
    return appwriteFileView(uploaded.$id);
  };

  // ---- Save ----
  const save = async () => {
    setErr("");
    const u = auth.currentUser;
    const uid = u?.uid;
    if (!uid) {
      setErr("Not signed in.");
      return;
    }
    if (!businessName.trim()) {
      setErr("Please enter your business name.");
      return;
    }

    try {
      setLoading(true);
      let photoURL: string | undefined = avatarRemoteUrl || undefined;
      if (avatarLocalUri) {
        photoURL = await uploadAvatarToAppwrite(avatarLocalUri);
        setAvatarRemoteUrl(photoURL);
      }

      await updateProfile(u, { displayName: businessName.trim(), ...(photoURL ? { photoURL } : {}) });

      const countryCode = deriveCountryCode(country);
      const profileRef = doc(db, "users", uid, "profile", uid);

      await setDoc(profileRef, {
        businessName: businessName.trim(),
        tagline: tagline.trim() || null,
        about: about.trim() || null,
        email: currentEmail || null,
        phone: phone.trim() || null,
        whatsapp: whatsapp.trim() || null,
        website: website.trim() || null,
        countryName: country.trim() || null,
        countryCode: countryCode || null,
        city: city.trim() || null,
        addressLine: addressLine.trim() || null,
        instagram: instagram.trim() || null,
        facebook: facebook.trim() || null,
        currency: currency.trim() || "MMK",
        language: language.trim() || "en",
        timeZone,
        visibility: { showEmail, showPhone },
        ...(photoURL ? { photoURL } : {}),
        profileComplete: true,
        updatedAt: new Date(),
      }, { merge: true });

      Alert.alert("✅ Profile saved!");
      router.replace("/auth/profile-view");
    } catch (e: any) {
      setErr(e?.message ?? "Could not save profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={styles.title}>Business Profile</Text>

      {/* Avatar */}
      <TouchableOpacity onPress={pickAvatar} style={styles.avatarWrap}>
        {avatarLocalUri || avatarRemoteUrl ? (
          <Image source={{ uri: avatarLocalUri || avatarRemoteUrl! }} style={styles.avatar} />
        ) : (
          <Ionicons name="person-circle-outline" size={96} color="#94a3b8" />
        )}
        <Text style={styles.avatarHint}>Add / Change photo</Text>
      </TouchableOpacity>

      <Section title="Business">
        <Input icon="briefcase-outline" placeholder="Business name" value={businessName} onChangeText={setBusinessName} />
        <Input icon="pricetags-outline" placeholder="Tagline" value={tagline} onChangeText={setTagline} />
        <Multiline icon="information-circle-outline" placeholder="About your business" value={about} onChangeText={setAbout} />
      </Section>

      <Section title="Contact">
        <Input icon="mail-outline" value={currentEmail} editable={false} />
        <Input icon="call-outline" placeholder="Phone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <Input icon="logo-whatsapp" placeholder="WhatsApp" value={whatsapp} onChangeText={setWhatsapp} />
        <Input icon="globe-outline" placeholder="Website" value={website} onChangeText={setWebsite} />
      </Section>

      <Section title="Location">
        <Input icon="flag-outline" placeholder="Country" value={country} onChangeText={setCountry} />
        <Input icon="business-outline" placeholder="City" value={city} onChangeText={setCity} />
        <Input icon="navigate-outline" placeholder="Address line" value={addressLine} onChangeText={setAddressLine} />
      </Section>

      <Section title="Socials">
        <Input icon="logo-instagram" placeholder="Instagram" value={instagram} onChangeText={setInstagram} />
        <Input icon="logo-facebook" placeholder="Facebook" value={facebook} onChangeText={setFacebook} />
      </Section>

      <Section title="Preferences">
        <Input icon="cash-outline" placeholder="Currency (MMK)" value={currency} onChangeText={setCurrency} />
        <Input icon="language-outline" placeholder="Language (en)" value={language} onChangeText={setLanguage} />
        <Input icon="time-outline" value={timeZone} editable={false} />
        <Row><Text style={styles.switchLabel}>Show email on profile</Text><Switch value={showEmail} onValueChange={setShowEmail} /></Row>
        <Row><Text style={styles.switchLabel}>Show phone on profile</Text><Switch value={showPhone} onValueChange={setShowPhone} /></Row>
      </Section>

      {!!err && <Text style={styles.err}>{err}</Text>}

      <TouchableOpacity style={styles.cta} onPress={save} disabled={loading}>
        <View style={styles.ctaInner}>{loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.ctaText}>SAVE PROFILE</Text>}</View>
      </TouchableOpacity>
    </ScrollView>
  );
}

/* --- Small UI Components --- */
const Section = ({ title, children }: React.PropsWithChildren<{ title: string }>) => (
  <View style={{ marginBottom: 18 }}><Text style={styles.sectionTitle}>{title}</Text>{children}</View>
);
const Row = ({ children }: React.PropsWithChildren<{}>) => (
  <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>{children}</View>
);
const Input = ({ icon, ...props }: React.ComponentProps<typeof TextInput> & { icon: React.ComponentProps<typeof Ionicons>["name"] }) => (
  <View style={styles.inputWrap}><Ionicons name={icon} size={18} color="#64748b" /><TextInput style={styles.input} placeholderTextColor="#94a3b8" {...props} /></View>
);
const Multiline = ({ icon, ...props }: React.ComponentProps<typeof TextInput> & { icon: React.ComponentProps<typeof Ionicons>["name"] }) => (
  <View style={[styles.inputWrap, { height: 110, alignItems: "flex-start", paddingTop: 10 }]}>
    <Ionicons name={icon} size={18} color="#64748b" style={{ marginTop: 2 }} />
    <TextInput style={[styles.input, { height: "100%", textAlignVertical: "top" }]} multiline numberOfLines={4} placeholderTextColor="#94a3b8" {...props} />
  </View>
);

/* --- Styles --- */
const styles = StyleSheet.create({
  screen: { padding: 22, paddingTop: 60, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "800", color: "#0f172a", marginBottom: 16 },
  sectionTitle: { fontSize: 14, fontWeight: "800", color: "#334155", marginBottom: 8, textTransform: "uppercase" },
  avatarWrap: { alignItems: "center", marginBottom: 12 },
  avatar: { width: 96, height: 96, borderRadius: 48 },
  avatarHint: { color: "#2563eb", marginTop: 4, fontWeight: "600" },
  inputWrap: { flexDirection: "row", alignItems: "center", gap: 8, marginVertical: 8, borderWidth: 1, borderColor: "#e2e8f0", borderRadius: 12, backgroundColor: "#f8fafc", paddingHorizontal: 12, height: 50 },
  input: { flex: 1, color: "#0f172a" },
  switchLabel: { fontSize: 14, color: "#0f172a", fontWeight: "600" },
  err: { color: "#dc2626", marginTop: 8 },
  cta: { marginTop: 16, borderRadius: 12, overflow: "hidden", marginBottom: 24 },
  ctaInner: { backgroundColor: "#2563eb", alignItems: "center", paddingVertical: 14, borderRadius: 12 },
  ctaText: { color: "#fff", fontWeight: "800" },
});
