// profit-report.tsx
import { useRouter } from "expo-router";
import { collection, getDocs, query } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useAccessibility } from "../../context/accessibility-context";
import { auth, db } from "../../firebase/firebaseConfig";

interface Product {
  name: string;
  capitalPrice: number;
  profitPercentage: number;
  finalPrice: number;
}

interface Order {
  id: string;
  products?: Array<{ name: string; price: number; quantity?: number }>;
  productName?: string;
  price?: number;
  payment: string;
  date: string;
  createdAt: any;
}

interface ProfitData {
  totalRevenue: number;
  totalCapital: number;
  totalProfit: number;
  soldCount: number;
}

export default function ProfitReportScreen() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Record<string, Product>>({});
  const [orders, setOrders] = useState<Order[]>([]);
  const [view, setView] = useState<"week" | "month">("month");

  const [weeklyProfit, setWeeklyProfit] = useState<ProfitData>({
    totalRevenue: 0,
    totalCapital: 0,
    totalProfit: 0,
    soldCount: 0,
  });

  const [monthlyProfit, setMonthlyProfit] = useState<ProfitData>({
    totalRevenue: 0,
    totalCapital: 0,
    totalProfit: 0,
    soldCount: 0,
  });

  const router = useRouter();
  const { t } = useTranslation();
  const { highContrast, largeText } = useAccessibility();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const user = auth.currentUser;
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      const productsSnap = await getDocs(
        collection(db, "users", user.uid, "products")
      );
      const productsMap: Record<string, Product> = {};
      productsSnap.forEach((doc) => {
        const data = doc.data();
        productsMap[data.name] = {
          name: data.name,
          capitalPrice: data.capitalPrice || 0,
          profitPercentage: data.profitPercentage || 0,
          finalPrice: data.finalPrice || 0,
        };
      });
      setProducts(productsMap);

      const ordersSnap = await getDocs(
        query(collection(db, "users", user.uid, "orders"))
      );
      const ordersList: Order[] = [];
      ordersSnap.forEach((doc) => {
        const data = doc.data();
        ordersList.push({
          id: doc.id,
          ...data,
        } as Order);
      });
      setOrders(ordersList);

      calculateProfits(productsMap, ordersList);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculateProfits = (
    productsMap: Record<string, Product>,
    ordersList: Order[]
  ) => {
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    let weekRevenue = 0, weekCapital = 0, weekSold = 0;
    let monthRevenue = 0, monthCapital = 0, monthSold = 0;

    ordersList.forEach((order) => {
      if (order.payment !== "Paid") return;

      let orderDate: Date;
      if (order.createdAt?.toDate) {
        orderDate = order.createdAt.toDate();
      } else if (order.date) {
        orderDate = new Date(order.date);
      } else {
        return;
      }

      const isWithinWeek = orderDate >= oneWeekAgo;
      const isWithinMonth = orderDate >= oneMonthAgo;

      if (order.products && Array.isArray(order.products)) {
        order.products.forEach((item) => {
          const product = productsMap[item.name];
          if (!product) return;

          const quantity = item.quantity || 1;
          const revenue = item.price * quantity;
          const capital = product.capitalPrice * quantity;

          if (isWithinWeek) {
            weekRevenue += revenue;
            weekCapital += capital;
            weekSold += quantity;
          }
          if (isWithinMonth) {
            monthRevenue += revenue;
            monthCapital += capital;
            monthSold += quantity;
          }
        });
      } else if (order.productName) {
        const product = productsMap[order.productName];
        if (!product) return;

        const revenue = order.price || product.finalPrice;
        const capital = product.capitalPrice;

        if (isWithinWeek) {
          weekRevenue += revenue;
          weekCapital += capital;
          weekSold += 1;
        }
        if (isWithinMonth) {
          monthRevenue += revenue;
          monthCapital += capital;
          monthSold += 1;
        }
      }
    });

    setWeeklyProfit({
      totalRevenue: weekRevenue,
      totalCapital: weekCapital,
      totalProfit: weekRevenue - weekCapital,
      soldCount: weekSold,
    });

    setMonthlyProfit({
      totalRevenue: monthRevenue,
      totalCapital: monthCapital,
      totalProfit: monthRevenue - monthCapital,
      soldCount: monthSold,
    });
  };

  const currentProfit = view === "week" ? weeklyProfit : monthlyProfit;
  const profitMargin = currentProfit.totalRevenue > 0
    ? ((currentProfit.totalProfit / currentProfit.totalRevenue) * 100).toFixed(1)
    : "0";

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>{t("Loading profit report...")}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, highContrast && { backgroundColor: "#000" }]}>
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Go back"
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
          {t("Profit Report")}
        </Text>
      </View>

      <View style={styles.toggleContainer}>
        <TouchableOpacity
          style={[
            styles.toggleButton,
            view === "week" && styles.toggleButtonActive,
            highContrast && view === "week" && { backgroundColor: "#FFD700" },
          ]}
          onPress={() => setView("week")}
        >
          <Text
            style={[
              styles.toggleText,
              view === "week" && styles.toggleTextActive,
              highContrast && view === "week" && { color: "#000" },
            ]}
          >
            {t("Last 7 Days")}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.toggleButton,
            view === "month" && styles.toggleButtonActive,
            highContrast && view === "month" && { backgroundColor: "#FFD700" },
          ]}
          onPress={() => setView("month")}
        >
          <Text
            style={[
              styles.toggleText,
              view === "month" && styles.toggleTextActive,
              highContrast && view === "month" && { color: "#000" },
            ]}
          >
            {t("Last 30 Days")}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View
          style={[
            styles.card,
            highContrast && { backgroundColor: "#222", borderColor: "#FFD700" },
          ]}
        >
          <Text
            style={[
              styles.cardTitle,
              largeText && { fontSize: 24 },
              highContrast && { color: "#FFD700" },
            ]}
          >
            {view === "week" ? t("Weekly Summary") : t("Monthly Summary")}
          </Text>

          <View style={styles.statRow}>
            <Text style={[styles.statLabel, highContrast && { color: "#fff" }]}>
              {t("Total Revenue")}:
            </Text>
            <Text
              style={[
                styles.statValue,
                { color: "#2563eb" },
                largeText && { fontSize: 22 },
                highContrast && { color: "#4dabf7" },
              ]}
            >
              {currentProfit.totalRevenue.toLocaleString()} MMK
            </Text>
          </View>

          <View style={styles.statRow}>
            <Text style={[styles.statLabel, highContrast && { color: "#fff" }]}>
              {t("Total Capital")}:
            </Text>
            <Text
              style={[
                styles.statValue,
                { color: "#ef4444" },
                largeText && { fontSize: 22 },
                highContrast && { color: "#ff6b6b" },
              ]}
            >
              {currentProfit.totalCapital.toLocaleString()} MMK
            </Text>
          </View>

          <View style={[styles.divider, highContrast && { backgroundColor: "#FFD700" }]} />

          <View style={styles.statRow}>
            <Text
              style={[
                styles.statLabel,
                { fontWeight: "bold" },
                largeText && { fontSize: 20 },
                highContrast && { color: "#FFD700" },
              ]}
            >
              {t("Net Profit")}:
            </Text>
            <Text
              style={[
                styles.statValue,
                { color: "#10b981", fontWeight: "bold" },
                largeText && { fontSize: 24 },
                highContrast && { color: "#51cf66" },
              ]}
            >
              {currentProfit.totalProfit.toLocaleString()} MMK
            </Text>
          </View>

          <View style={styles.statRow}>
            <Text style={[styles.statLabel, highContrast && { color: "#fff" }]}>
              {t("Profit Margin")}:
            </Text>
            <Text
              style={[
                styles.statValue,
                { color: "#10b981" },
                largeText && { fontSize: 22 },
                highContrast && { color: "#51cf66" },
              ]}
            >
              {profitMargin}%
            </Text>
          </View>

          <View style={styles.statRow}>
            <Text style={[styles.statLabel, highContrast && { color: "#fff" }]}>
              {t("Items Sold")}:
            </Text>
            <Text
              style={[
                styles.statValue,
                largeText && { fontSize: 22 },
                highContrast && { color: "#fff" },
              ]}
            >
              {currentProfit.soldCount}
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.infoCard,
            highContrast && { backgroundColor: "#1a1a3e", borderColor: "#FFD700" },
          ]}
        >
          <Text
            style={[
              styles.infoTitle,
              largeText && { fontSize: 18 },
              highContrast && { color: "#FFD700" },
            ]}
          >
            ℹ️ {t("How Profit is Calculated")}
          </Text>
          <Text style={[styles.infoText, highContrast && { color: "#ccc" }]}>
            • {t("Revenue = Sum of all paid orders")}
          </Text>
          <Text style={[styles.infoText, highContrast && { color: "#ccc" }]}>
            • {t("Capital = Sum of capital prices × quantities sold")}
          </Text>
          <Text style={[styles.infoText, highContrast && { color: "#ccc" }]}>
            • {t("Net Profit = Revenue - Capital")}
          </Text>
          <Text style={[styles.infoText, highContrast && { color: "#ccc" }]}>
            • {t("Only 'Paid' orders are counted")}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 18 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 30,
  },
  backButton: { padding: 10 },
  backImage: { width: 24, height: 24, tintColor: "#395886" },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#395886",
    marginLeft: 10,
  },
  toggleContainer: {
    flexDirection: "row",
    marginBottom: 20,
    borderRadius: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#ccc",
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    backgroundColor: "#f9f9f9",
  },
  toggleButtonActive: {
    backgroundColor: "#2563eb",
  },
  toggleText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
  toggleTextActive: {
    color: "#fff",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#395886",
    marginBottom: 16,
  },
  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 8,
  },
  statLabel: {
    fontSize: 16,
    color: "#666",
  },
  statValue: {
    fontSize: 18,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: "#e5e7eb",
    marginVertical: 12,
  },
  infoCard: {
    backgroundColor: "#eff6ff",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#bfdbfe",
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2563eb",
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: "#4b5563",
    marginVertical: 4,
    lineHeight: 20,
  },
});
