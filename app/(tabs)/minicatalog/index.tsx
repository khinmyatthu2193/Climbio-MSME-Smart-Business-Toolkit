// // app/index.tsx
// import { router, useNavigation } from "expo-router";
// import React, { useEffect } from "react";
// import { Button, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// export default function IndexScreen() {
//   const navigation = useNavigation();

//   useEffect(() => {
//     navigation.setOptions({ title: "Home" });
//   }, [navigation]);
//   return (
    
//     <View style={styles.container}>
//        <View style={styles.headerRow}>
//         <TouchableOpacity style={styles.backButton} onPress={() => router.replace('/')}>
//           <Image source={require('../../../assets/images/back.png')} style={styles.backImage} />
//         </TouchableOpacity>
//         <Text style={styles.stitle}>Mini Catalog</Text>
//       </View>

//       <View style={styles.container}>
      
  
//       <Text style={styles.title}>Welcome to Climbio!</Text>
//       <Text style={styles.subtitle}>
//         Your mini product catalog is ready to go.
//       </Text>

//       <View style={styles.buttonWrapper}>
//         <Button
//           title="➕ Add New Product"
//           onPress={() => router.push("/minicatalog/add-product")}
//         />
//       </View>

//       <View style={styles.buttonWrapper}>
//         <Button
//           title="📦 View Product List"
//           onPress={() => router.push("/minicatalog/product-list")}
//         />
//       </View>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 18,
//     backgroundColor: "#fff",
//   },
//   ccontainer: {
//     flex: 1,
//     padding: 18,
//     paddingTop: 50,
//     backgroundColor: "#fff",
//     justifyContent: "center",
//   },
//   title: {
//     fontSize: 26,
//     fontWeight: "bold",
//     textAlign: "center",
//     marginBottom: 12,
//   },
//     stitle: { fontSize: 30, fontWeight: "bold", marginBottom: 12, color: "#395886", marginRight: 140 },
 
//   subtitle: {
//     fontSize: 16,
//     textAlign: "center",
//     marginBottom: 24,
//     color: "#555",
//   },
//   buttonWrapper: {
//     marginVertical: 10,
//   },
//    headerRow: {
//     flexDirection: 'row',
//     alignItems: 'stretch',
//     marginBottom: 20,
//     marginTop: 30,
//   },
//   backButton: {
//     padding: 10,
//   },
//    backImage: {
//     width: 24,
//     height: 24,
//     tintColor: '#395886',
//     marginLeft: -10,
//   },
// });



// app/index.tsx
import { router, useNavigation } from "expo-router";
import * as Speech from "expo-speech";
import React, { useEffect } from "react";
import {
  AccessibilityInfo,
  Button,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAccessibility } from "../../../context/accessibility-context";

export default function IndexScreen() {
  const navigation = useNavigation();
  const { highContrast, largeText, voiceFeedback } = useAccessibility();

  useEffect(() => {
    navigation.setOptions({ title: "Mini Catalog" });
  }, [navigation]);

  const handleAddProduct = async () => {
    try {
      const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();

      if (voiceFeedback) {
        if (isScreenReaderEnabled) {
          AccessibilityInfo.announceForAccessibility("Opening Add New Product");
        } else {
          Speech.speak("Opening Add New Product");
        }
      }

      router.push("/minicatalog/add-product");
    } catch (err) {
      console.log("Error in handleAddProduct", err);
      router.push("/minicatalog/add-product");
    }
  };

  const handleViewProducts = async () => {
    try {
      const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();

      if (voiceFeedback) {
        if (isScreenReaderEnabled) {
          AccessibilityInfo.announceForAccessibility("Opening Product List");
        } else {
          Speech.speak("Opening Product List");
        }
      }

      router.push("/minicatalog/product-list");
    } catch (err) {
      console.log("Error in handleViewProducts", err);
      router.push("/minicatalog/product-list");
    }
  };

  return (
    <View
      style={[
        styles.container,
        highContrast && { backgroundColor: "#000" },
      ]}
    >
      {/* Header Row */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          style={styles.backButton}
          onPress={() => router.replace("/")}
        >
          <Image
            source={require("../../../assets/images/back.png")}
            style={[
              styles.backImage,
              highContrast && { tintColor: "#FFD700" },
            ]}
          />
        </TouchableOpacity>

        <Text
          style={[
            styles.stitle,
            largeText && { fontSize: 34 },
            highContrast && { color: "#fff" },
          ]}
          accessibilityLabel="Mini Catalog"
        >
          Mini Catalog
        </Text>
      </View>

      {/* Body */}
      <Text
        style={[
          styles.title,
          largeText && { fontSize: 32 },
          highContrast && { color: "#fff" },
        ]}
        accessibilityLabel="Welcome to Climbio! Your mini product catalog is ready to go."
      >
        Welcome to Climbio!M
      </Text>

      <Text
        style={[
          styles.subtitle,
          largeText && { fontSize: 20 },
          highContrast && { color: "#ccc" },
        ]}
      >
        Your mini product catalog is ready to go.
      </Text>

      {/* Buttons */}
      <View style={styles.buttonWrapper}>
        <Button
          title="➕ Add New Product"
          color={highContrast ? "#FFD700" : undefined}
          onPress={handleAddProduct}
          accessibilityLabel="Add a new product"
        />
      </View>

      <View style={styles.buttonWrapper}>
        <Button
          title="📦 View Product List"
          color={highContrast ? "#FFD700" : undefined}
          onPress={handleViewProducts}
          accessibilityLabel="View product list"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    backgroundColor: "#fff",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 30,
  },
  backButton: {
    padding: 10,
  },
  backImage: {
    width: 24,
    height: 24,
    tintColor: "#395886",
    marginLeft: -10,
  },
  stitle: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#395886",
    marginLeft: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
    color: "#395886",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 24,
    color: "#555",
  },
  buttonWrapper: {
    marginVertical: 10,
  },
});
