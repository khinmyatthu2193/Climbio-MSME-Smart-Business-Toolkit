import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import * as MediaLibrary from "expo-media-library";
import { useRouter } from "expo-router";
import * as Sharing from "expo-sharing";
import React, { useCallback, useMemo, useRef, useState } from "react";
import {
  Dimensions,
  ImageBackground,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import ViewShot from "react-native-view-shot";

const { width } = Dimensions.get("window");
const CANVAS_W = width; // full width preview
const CANVAS_H = Math.round((width * 4) / 5); // 5:4 portrait-ish

// ---------- Types ----------
interface FlyerValues {
  title: string;
  details: string;
  subtext: string; // e.g., date/time or location
  cta: string; // call to action
  brandTop?: string; // small header (optional)
  bgImage?: string | null;
  primary: string;
  secondary: string;
  accent: string;
}

interface TemplateProps {
  v: FlyerValues;
}

// ---------- Color Presets ----------
const PALETTES = [
  { name: "Sunset", primary: "#FF6B6B", secondary: "#FFD166", accent: "#1A1A1A" },
  { name: "Electric", primary: "#5B8CFF", secondary: "#00D4FF", accent: "#0F172A" },
  { name: "Mint", primary: "#34D399", secondary: "#A7F3D0", accent: "#111827" },
  { name: "Royal", primary: "#7C3AED", secondary: "#C084FC", accent: "#0B0B0C" },
  { name: "Climbio", primary: "#0EA5E9", secondary: "#22D3EE", accent: "#0B1220" },
];

// ---------- Templates (UNCHANGED) ----------
// T1: Bold Gradient
function TemplateBoldGradient({ v }: TemplateProps) {
  return (
    <LinearGradient
      colors={[v.primary, v.secondary]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.canvas}
    >
      {v.bgImage ? (
        <ImageBackground
          source={{ uri: v.bgImage }}
          resizeMode="cover"
          style={[StyleSheet.absoluteFill]}
          imageStyle={{ opacity: 0.15 }}
        />
      ) : null}

      {v.brandTop ? (
        <Text style={[s.badge, { backgroundColor: `${v.accent}CC` }]}>{v.brandTop}</Text>
      ) : null}

      <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: 22 }}>
        <Text style={[s.title, { color: "#FFFFFF" }]} numberOfLines={3}>
          {v.title}
        </Text>
        <Text style={[s.details, { color: "#F8FAFC" }]} numberOfLines={5}>
          {v.details}
        </Text>
      </View>

      <View style={{ padding: 22 }}>
        <View style={[s.pill, { backgroundColor: "#FFFFFF" }]}>
          <Text style={[s.pillText, { color: v.accent }]}>{v.subtext}</Text>
        </View>
        {v.cta ? (
          <View style={[s.ctaBtn, { backgroundColor: v.accent }]}>
            <Text style={[s.ctaText]}>{v.cta}</Text>
          </View>
        ) : null}
      </View>
    </LinearGradient>
  );
}

// T2: Minimal Card
function TemplateMinimalCard({ v }: TemplateProps) {
  return (
    <View style={[styles.canvas, { backgroundColor: v.secondary }]}>
      {v.bgImage ? (
        <ImageBackground
          source={{ uri: v.bgImage }}
          resizeMode="cover"
          style={[StyleSheet.absoluteFill]}
          imageStyle={{ opacity: 0.1 }}
        />
      ) : null}

      <View style={{ flex: 1, justifyContent: "flex-end", padding: 20 }}>
        {v.brandTop ? <Text style={[s.brand, { color: v.accent }]}>{v.brandTop}</Text> : null}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 18,
            padding: 18,
            shadowColor: "#000",
            shadowOpacity: 0.1,
            shadowRadius: 12,
            elevation: 4,
          }}
        >
          <Text style={[s.title, { color: v.accent }]} numberOfLines={3}>
            {v.title}
          </Text>
          <Text style={[s.details, { color: "#374151" }]} numberOfLines={5}>
            {v.details}
          </Text>
          <View style={{ height: 12 }} />
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: v.primary }} />
            <Text style={[s.subtext, { color: "#111827" }]}>{v.subtext}</Text>
          </View>
          {v.cta ? (
            <View style={[s.ctaBtn, { backgroundColor: v.primary, marginTop: 14 }]}>
              <Text style={s.ctaText}>{v.cta}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
}

// T3: Diagonal Cut
function TemplateDiagonal({ v }: TemplateProps) {
  return (
    <View style={[styles.canvas, { backgroundColor: v.accent }]}>
      <LinearGradient
        colors={[v.primary, v.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          position: "absolute",
          top: 0,
          left: -CANVAS_W * 0.2,
          width: CANVAS_W * 1.4,
          height: CANVAS_H * 0.55,
          transform: [{ rotate: "-10deg" }],
          borderBottomLeftRadius: 28,
          borderBottomRightRadius: 28,
        }}
      />

      {v.bgImage ? (
        <ImageBackground
          source={{ uri: v.bgImage }}
          resizeMode="cover"
          style={[StyleSheet.absoluteFill]}
          imageStyle={{ opacity: 0.12 }}
        />
      ) : null}

      <View style={{ padding: 22, flex: 1, justifyContent: "flex-end" }}>
        {v.brandTop ? <Text style={[s.brand, { color: "#FFFFFFAA" }]}>{v.brandTop}</Text> : null}
        <Text style={[s.title, { color: "#FFFFFF" }]} numberOfLines={3}>
          {v.title}
        </Text>
        <Text style={[s.details, { color: "#D1D5DB" }]} numberOfLines={4}>
          {v.details}
        </Text>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
          <View style={[s.pill, { backgroundColor: "#FFFFFF" }]}>
            <Text style={[s.pillText, { color: v.accent }]}>{v.subtext}</Text>
          </View>
          {v.cta ? (
            <View style={[s.ctaBtn, { backgroundColor: v.secondary }]}>
              <Text style={[s.ctaText, { color: v.accent }]}>{v.cta}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const TEMPLATES = [
  { id: "bold", name: "Bold Gradient", Component: TemplateBoldGradient },
  { id: "minimal", name: "Minimal Card", Component: TemplateMinimalCard },
  { id: "diagonal", name: "Diagonal Cut", Component: TemplateDiagonal },
];

// ---------- Main Screen ----------
export default function FlyerGeneratorScreen() {
  const router = useRouter();

  const [tplId, setTplId] = useState<string>(TEMPLATES[0].id);
  const [values, setValues] = useState<FlyerValues>({
    title: "48-Hour Flash Sale",
    details: "Buy 1 Get 1 on selected items. Free delivery inside Yangon.",
    subtext: "This Weekend · 10–12 Oct",
    cta: "Shop Now",
    brandTop: "CLIMBIO PROMO",
    bgImage: null,
    ...PALETTES[4], // keep your original palettes/templates
  });

  // Upstream typings of ViewShot don't declare ref; we only need capture()
  type ViewShotHandle = { capture: (opts?: any) => Promise<string> };
  const viewRef = useRef<ViewShotHandle | null>(null);

  const Template = useMemo(
    () => TEMPLATES.find((t) => t.id === tplId)!.Component,
    [tplId]
  );

  const update = (key: keyof FlyerValues, val: string | null) => {
    setValues((p) => ({ ...p, [key]: val }));
  };

  const pickImage = useCallback(async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return;
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.9,
    });
    if (!res.canceled) {
      update("bgImage", res.assets?.[0]?.uri || null);
    }
  }, []);

  const clearImage = () => update("bgImage", null);

  const saveImage = useCallback(async () => {
    try {
      const uri = await viewRef.current?.capture?.();
      if (!uri) throw new Error("Capture failed");
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== "granted") throw new Error("Permission denied");
      const asset = await MediaLibrary.createAssetAsync(uri);
      await MediaLibrary.createAlbumAsync("Climbio Flyers", asset, false);
      alert("Saved to Photos › Climbio Flyers ✅");
    } catch (e: any) {
      alert("Save failed: " + e?.message);
    }
  }, []);

  const shareImage = useCallback(async () => {
    try {
      const uri = await viewRef.current?.capture?.();
      if (!uri) throw new Error("Capture failed");
    if (Platform.OS === "ios" || (await Sharing.isAvailableAsync())) {
        await Sharing.shareAsync(uri);
      } else {
        alert("Sharing not available on this device");
      }
    } catch (e: any) {
      alert("Share failed: " + e?.message);
    }
  }, []);

  const applyPalette = (p: { primary: string; secondary: string; accent: string }) => {
    setValues((v) => ({ ...v, ...p }));
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      {/* Header with Back icon */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={24} color="#2563EB" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Flyer Generator</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {/* Preview Canvas */}
        <ViewShot
          ref={(node: any) => {
            viewRef.current = node;
          }}
          style={[styles.shadowWrap]}
          options={{ format: "png", quality: 1 }}
        >
          <Template v={values} />
        </ViewShot>

        {/* Controls */}
        <View style={styles.panel}>
          <Text style={s.sectionLabel}>Template</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 10 }}>
            {TEMPLATES.map((t) => (
              <TouchableOpacity
                key={t.id}
                onPress={() => setTplId(t.id)}
                style={[s.chip, tplId === t.id && { backgroundColor: "#2563EB" }]}
              >
                <Text style={[s.chipText, tplId === t.id && { color: "#FFFFFF" }]}>{t.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={s.sectionLabel}>Content</Text>
          <Input
            label="Top label (small)"
            value={values.brandTop ?? ""}
            onChangeText={(t: string) => update("brandTop", t)}
            placeholder="e.g., CLIMBIO PROMO"
          />
          <Input
            multiline
            label="Offer title"
            value={values.title}
            onChangeText={(t: string) => update("title", t)}
            placeholder="e.g., Weekend Mega Sale"
          />
          <Input
            multiline
            label="Details"
            value={values.details}
            onChangeText={(t: string) => update("details", t)}
            placeholder="e.g., Buy1Get1 • Free Delivery • Limited Stock"
          />
          <Input
            label="Time/Location"
            value={values.subtext}
            onChangeText={(t: string) => update("subtext", t)}
            placeholder="e.g., 12–14 Oct • Yangon"
          />
          <Input
            label="Call to action"
            value={values.cta}
            onChangeText={(t: string) => update("cta", t)}
            placeholder="e.g., Shop Now / Learn More"
          />

          <Text style={s.sectionLabel}>Brand Colors</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 10 }}>
            {PALETTES.map((p) => (
              <TouchableOpacity key={p.name} onPress={() => applyPalette(p)} style={s.paletteWrap}>
                <View style={[s.swatch, { backgroundColor: p.primary }]} />
                <View style={[s.swatch, { backgroundColor: p.secondary }]} />
                <View style={[s.swatch, { backgroundColor: p.accent }]} />
                <Text style={s.paletteLabel}>{p.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={s.sectionLabel}>Background</Text>
          <View style={{ flexDirection: "row", gap: 10 }}>
            <Button title="Pick image" onPress={pickImage} />
            <Button title="Clear" onPress={clearImage} variant="ghost" />
          </View>

          <View style={{ height: 10 }} />
          <View style={{ flexDirection: "row", gap: 10 }}>
            <Button title="Save PNG" onPress={saveImage} />
            <Button title="Share" onPress={shareImage} variant="secondary" />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

// ---------- UI bits ----------
function Input({ label, multiline, ...rest }: any) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={[s.label]}>{label}</Text>
      <TextInput
        {...rest}
        multiline={multiline}
        numberOfLines={multiline ? 3 : 1}
        style={[s.input, multiline && { height: 90, textAlignVertical: "top" }]}
        placeholderTextColor="#9CA3AF"
      />
    </View>
  );
}

function Button({
  title,
  onPress,
  variant = "primary",
}: {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "ghost";
}) {
  const base = [s.btn];
  let bg = { backgroundColor: "#2563EB" }; // blue theme
  let text = { color: "#FFFFFF" };
  if (variant === "secondary") {
    bg = { backgroundColor: "#60A5FA" };
    text = { color: "#0B0B0C" };
  }
  if (variant === "ghost") {
    bg = { backgroundColor: "transparent", borderWidth: 1, borderColor: "#93C5FD" } as any;
    text = { color: "#1E3A8A" };
  }
  return (
    <TouchableOpacity onPress={onPress} style={[...base, bg]}>
      <Text style={[s.btnText, text]}>{title}</Text>
    </TouchableOpacity>
  );
}

// ---------- Styles ----------
const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  headerTitle: {
    marginLeft: 12,
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
  },
  canvas: {
    width: CANVAS_W - 32,
    height: CANVAS_H,
    borderRadius: 24,
    overflow: "hidden",
  },
  shadowWrap: {
    alignSelf: "center",
    borderRadius: 24,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
    marginBottom: 16,
  },
  panel: {
    backgroundColor: "#F9FAFB", // light panel on white
    borderRadius: 16,
    padding: 14,
    gap: 6,
    borderWidth: 1,
    borderColor: "#EEF2F7",
  },
});

const s = StyleSheet.create({
  sectionLabel: { color: "#2563EB", fontSize: 13, marginBottom: 6 },
  label: { color: "#1F2937", marginBottom: 6 },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: "#111827",
  },
  chip: {
    backgroundColor: "#E5E7EB",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    marginRight: 8,
  },
  chipText: { color: "#111827" },
  paletteWrap: { marginRight: 12, alignItems: "center" },
  swatch: { width: 30, height: 18, borderRadius: 6, marginBottom: 4 },
  paletteLabel: { color: "#6B7280", fontSize: 12 },
  badge: {
    alignSelf: "flex-start",
    marginTop: 16,
    marginLeft: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    color: "#FFF",
    fontWeight: "600",
    fontSize: 12,
  },
  title: { fontSize: 32, fontWeight: "800", lineHeight: 36 },
  details: { marginTop: 10, fontSize: 14, lineHeight: 20, fontWeight: "500" },
  brand: { fontSize: 12, fontWeight: "700", letterSpacing: 1 },
  subtext: { fontSize: 14, fontWeight: "700" },
  pill: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  pillText: { fontSize: 12, fontWeight: "700" },
  ctaBtn: {
    alignSelf: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    marginTop: 10,
  },
  ctaText: { color: "#0B0B0C", fontWeight: "800" },
  btn: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  btnText: { fontWeight: "800", letterSpacing: 0.3 },
});
