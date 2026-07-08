import { Picker } from "@react-native-picker/picker";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type Rates = Record<string, number>;
type CurrencyCode = "MMK" | "USD" | "JPY" | "KRW" | "CNY" | "THB" | "SGD" | "INR";

type Currency = {
  code: CurrencyCode;
  name: string;
  flag: string;
};

const CURRENCIES: Currency[] = [
  { code: "MMK", name: "Myanmar Kyat", flag: "🇲🇲" },
  { code: "USD", name: "US Dollar", flag: "🇺🇸" },
  { code: "JPY", name: "Japanese Yen", flag: "🇯🇵" },
  { code: "KRW", name: "Korean Won", flag: "🇰🇷" },
  { code: "CNY", name: "Chinese Yuan", flag: "🇨🇳" },
  { code: "THB", name: "Thai Baht", flag: "🇹🇭" },
  { code: "SGD", name: "Singapore Dollar", flag: "🇸🇬" },
  { code: "INR", name: "Indian Rupee", flag: "🇮🇳" },
];

// How often to auto-refresh (ms)
const REFRESH_MS = 5 * 60 * 1000;

// Safe number formatter for older Android JSC
const formatNumber = (n: number, maxFrac = 6) => {
  try {
    return new Intl.NumberFormat(undefined, { maximumFractionDigits: maxFrac }).format(n);
  } catch {
    return Number.isFinite(n) ? n.toFixed(Math.min(maxFrac, 6)) : "—";
  }
};

export default function ExchangeScreen() {
  // Both sides can be changed (including MMK on either side)
  const [leftCode, setLeftCode] = useState<CurrencyCode>("MMK");
  const [rightCode, setRightCode] = useState<CurrencyCode>("USD");
  const [leftAmount, setLeftAmount] = useState<string>("1"); // default 1 MMK
  const [rightAmount, setRightAmount] = useState<string>("");

  const [rates, setRates] = useState<Rates | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchRates = useCallback(async () => {
    try {
      const res = await fetch("https://open.er-api.com/v6/latest/USD");
      const json = await res.json();
      if (json.result !== "success") throw new Error("Failed to load rates");
      setRates(json.rates as Rates);
      setUpdatedAt(json.time_last_update_utc || new Date().toUTCString());
      setError(null);
    } catch (e: any) {
      setError(e?.message || "Unable to fetch rates");
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load + periodic refresh
  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setInterval> | undefined;

    (async () => {
      setLoading(true);
      await fetchRates();
      if (!cancelled) {
        // kick off auto-refresh loop
        timer = setInterval(fetchRates, REFRESH_MS);
      }
    })();

    return () => {
      cancelled = true;
      if (timer) clearInterval(timer);
    };
  }, [fetchRates]);

  // Pull-to-refresh
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchRates();
    setRefreshing(false);
  }, [fetchRates]);

  // Cross-rate: 1 FROM = ? TO (using USD base)
  const getRate = (from: CurrencyCode, to: CurrencyCode) => {
    if (!rates) return 0;
    if (from === to) return 1;
    const fromPerUSD = rates[from]; // amount of FROM per 1 USD
    const toPerUSD = rates[to];     // amount of TO per 1 USD
    return toPerUSD / fromPerUSD;
  };

  // Show helper: "1 LEFT = X RIGHT"
  const rateLine = useMemo(() => {
    if (!rates) return "";
    const r = getRate(leftCode, rightCode);
    return `1 ${leftCode} = ${formatNumber(r, 6)} ${rightCode}`;
  }, [rates, leftCode, rightCode]);

  // Typing on LEFT updates RIGHT
  const onLeftAmountChange = (txt: string) => {
    const cleaned = txt.replace(/[^0-9.]/g, "");
    setLeftAmount(cleaned);
    const val = parseFloat(cleaned) || 0;
    const r = getRate(leftCode, rightCode);
    setRightAmount(r ? formatNumber(val * r) : "");
  };

  // Typing on RIGHT updates LEFT (reverse)
  const onRightAmountChange = (txt: string) => {
    const cleaned = txt.replace(/[^0-9.]/g, "");
    setRightAmount(cleaned);
    const val = parseFloat(cleaned) || 0;
    const r = getRate(rightCode, leftCode);
    setLeftAmount(r ? formatNumber(val * r) : "");
  };

  // If either currency code or rates change, recompute RIGHT from current LEFT amount
  useEffect(() => {
    if (!rates) return;
    const val = parseFloat(leftAmount.replace(/,/g, "")) || 0;
    const r = getRate(leftCode, rightCode);
    setRightAmount(r ? formatNumber(val * r) : "");
  }, [leftCode, rightCode, rates]); // eslint-disable-line react-hooks/exhaustive-deps

  // Swap sides (codes + amounts)
  const swap = () => {
    setLeftCode((prev) => {
      const newLeft = rightCode;
      setRightCode(prev);
      return newLeft as CurrencyCode;
    });
    setLeftAmount((prev) => {
      const newLeftAmt = rightAmount;
      setRightAmount(prev);
      return newLeftAmt;
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>EXCHANGE</Text>
            <View style={{ flexDirection: "row", gap: 8 }}>
              
              <TouchableOpacity onPress={swap} style={styles.swapBtn}>
                <Text style={styles.swapTxt}>⇄</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* LEFT SIDE */}
          <View style={styles.box}>
            <View style={styles.row}>
              <View style={styles.pickerWrap}>
                <Picker
                  selectedValue={leftCode}
                  onValueChange={(val) => setLeftCode(val as CurrencyCode)}
                  dropdownIconColor="#666"
                  mode="dropdown"
                  style={styles.picker}
                >
                  {CURRENCIES.map((c) => (
                    <Picker.Item
                      key={c.code}
                      label={`${c.flag} ${c.name} (${c.code})`}
                      value={c.code}
                    />
                  ))}
                </Picker>
              </View>
              <View style={styles.amountWrap}>
                <TextInput
                  value={leftAmount}
                  onChangeText={onLeftAmountChange}
                  placeholder="0"
                  keyboardType={Platform.OS === "ios" ? "decimal-pad" : "numeric"}
                  style={styles.amountInput}
                />
              </View>
            </View>
          </View>

          <Text style={styles.arrow}>⇅ Convert</Text>

          {/* RIGHT SIDE */}
          <View style={styles.box}>
            <View style={styles.row}>
              <View style={styles.pickerWrap}>
                <Picker
                  selectedValue={rightCode}
                  onValueChange={(val) => setRightCode(val as CurrencyCode)}
                  dropdownIconColor="#666"
                  mode="dropdown"
                  style={styles.picker}
                >
                  {CURRENCIES.map((c) => (
                    <Picker.Item
                      key={c.code}
                      label={`${c.flag} ${c.name} (${c.code})`}
                      value={c.code}
                    />
                  ))}
                </Picker>
              </View>
              <View style={styles.amountWrap}>
                <TextInput
                  value={rightAmount}
                  onChangeText={onRightAmountChange}
                  placeholder="0"
                  keyboardType={Platform.OS === "ios" ? "decimal-pad" : "numeric"}
                  style={styles.amountInput}
                />
              </View>
            </View>
          </View>

          {/* Meta / rate line */}
          <View style={styles.metaRow}>
            {loading ? (
              <ActivityIndicator />
            ) : (
              <Text style={styles.metaText}>{rates ? rateLine : "Loading rates…"}</Text>
            )}
            {!!updatedAt && (
              <Text style={styles.metaText}>
                {new Date(updatedAt).toLocaleString()}
              </Text>
            )}
          </View>

          {!!error && <Text style={styles.error}>{error}</Text>}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#7292c9ff" },
  scrollContent: { flexGrow: 1, padding: 16, justifyContent: "center", alignItems: "center" },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: 24,
    padding: 16,
    shadowColor: "#ad21adff",
    shadowOpacity: 2,
    shadowRadius: 20,
    elevation: 60,
    height:500,
  },
  headerRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  title: { letterSpacing: 2, color: "#6b7280", fontWeight: "600", fontSize: 22,top:10, },
  swapBtn: { backgroundColor: "#fff", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, marginLeft: 8,top:10, },
  swapTxt: { fontSize: 18, color: "#111827" },

  box: {
     backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    marginTop: 16,
    shadowColor: "#f7337bff",
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
    height:100,
  },
  row: { flexDirection: "row", alignItems: "center" },
  pickerWrap: {
   flex: 1,
    marginRight: 5,
    height:60,
  },
  picker: { height: 60},
  amountWrap: { flex: 1, alignItems: "flex-end" },
  amountInput: { fontSize: 28, fontWeight: "700", color: "#111827", minWidth: 120, textAlign: "right" },

  arrow: { top: 30, textAlign: "center", color: "#9ca3af", marginBottom: 5, fontSize: 16 },

  metaRow: { marginTop: 16, flexDirection: "row", justifyContent: "space-between" },
  metaText: { color: "#1849abff", fontSize: 14,top:30, },

  error: {
    marginTop: 8,
    color: "#b91c1c",
    backgroundColor: "#fef2f2",
    borderColor: "#fee2e2",
    borderWidth: 1,
    padding: 8,
    borderRadius: 12,
    fontSize: 12,
  },
});
