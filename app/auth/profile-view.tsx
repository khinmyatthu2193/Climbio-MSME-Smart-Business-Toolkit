import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { doc, getDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { auth, db } from "../../firebase/firebaseConfig";

export default function ProfileView() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const uid = auth.currentUser?.uid;
        if (!uid) return;
        const snap = await getDoc(doc(db, "users", uid, "profile", uid));
        if (snap.exists()) setProfile(snap.data());
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#2563eb" /></View>;

  if (!profile) {
    return (
      <View style={styles.center}>
        <Text>No profile found.</Text>
        <TouchableOpacity onPress={() => router.push("/auth/profile-setup")}>
          <Text style={styles.link}>Create Profile</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <View style={styles.header}>
        {profile.photoURL ? (
          <Image source={{ uri: profile.photoURL }} style={styles.avatar} />
        ) : (
          <Ionicons name="person-circle-outline" size={96} color="#94a3b8" />
        )}
        <Text style={styles.name}>{profile.businessName}</Text>
        {profile.tagline ? <Text style={styles.tagline}>{profile.tagline}</Text> : null}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text>{profile.about || "—"}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact</Text>
        {profile.visibility?.showEmail && <Text>📧 {profile.email}</Text>}
        {profile.visibility?.showPhone && profile.phone && <Text>📞 {profile.phone}</Text>}
        {profile.whatsapp ? <Text>💬 WhatsApp: {profile.whatsapp}</Text> : null}
        {profile.website ? <Text>🌐 {profile.website}</Text> : null}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Location</Text>
        <Text>{profile.city}, {profile.countryName}</Text>
        <Text>{profile.addressLine}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Socials</Text>
        {profile.instagram && <Text>📸 Instagram: {profile.instagram}</Text>}
        {profile.facebook && <Text>📘 Facebook: {profile.facebook}</Text>}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <Text>Currency: {profile.currency}</Text>
        <Text>Language: {profile.language}</Text>
        <Text>Timezone: {profile.timeZone}</Text>
      </View>

      <TouchableOpacity style={styles.editBtn} onPress={() => router.push("/auth/profile-setup")}>
        <Ionicons name="create-outline" size={18} color="#fff" />
        <Text style={styles.editText}>Edit Profile</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 22, paddingTop: 60, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: { alignItems: "center", marginBottom: 20 },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  name: { fontSize: 22, fontWeight: "800", marginTop: 10 },
  tagline: { fontStyle: "italic", color: "#64748b", marginTop: 4 },
  section: { marginBottom: 16 },
  sectionTitle: { fontWeight: "700", marginBottom: 6, color: "#334155" },
  editBtn: {
    backgroundColor: "#2563eb",
    paddingVertical: 12,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },
  editText: { color: "#fff", fontWeight: "700" },
  link: { color: "#2563eb", marginTop: 8 },
});
