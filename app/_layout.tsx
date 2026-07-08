import { useFonts } from 'expo-font';
import { Slot, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { getAuth, onAuthStateChanged, User } from "firebase/auth";
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AccessibilityProvider } from "../context/accessibility-context";
import { CustomerProvider } from "../context/customer-context";
import { SmartInboxProvider } from "../context/smart-inbox-context";
import { app } from '../firebase/firebaseConfig';
import "../shim";

// ✅ i18n (JS file works fine in TS)
import { I18nextProvider } from "react-i18next";
import "../src/i18n";
import i18n from "../src/i18n";

export default function Layout() {
  const [fontsLoaded] = useFonts({
    DancingScript: require('../assets/fonts/DancingScript-VariableFont_wght.ttf'),
    RobotoItalic: require('../assets/fonts/Roboto-Italic-VariableFont_wdth,wght.ttf'),
    RobotoVariable: require('../assets/fonts/Roboto-VariableFont_wdth,wght.ttf'),
    UbuntuBold: require('../assets/fonts/Ubuntu-Bold.ttf'),
    UbuntuItalic: require('../assets/fonts/Ubuntu-Italic.ttf'),
    FlavorsRegular: require('../assets/fonts/Flavors-Regular.ttf'),
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    // ✅ Myanmar Unicode font (recommended)
    NotoSansMyanmarMedium: require('../assets/fonts/NotoSansMyanmar-Medium.ttf'),
    NotoSansMyanmarExtraBold: require('../assets/fonts/NotoSansMyanmar-ExtraBold.ttf'),
    NotoSansMyanmarLight: require('../assets/fonts/NotoSansMyanmar-Light.ttf'),


  });

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const router = useRouter();
  const segments = useSegments();
  const auth = getAuth(app);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.replace('/auth/login'); // not logged in
      } else if (segments[0] === 'auth') {
        router.replace('/'); // logged in → home
      }
    }
  }, [user, loading]);

  if (!fontsLoaded || loading) return null;

  return (
    <I18nextProvider i18n={i18n}>
      <AccessibilityProvider>
        <SmartInboxProvider>
        <CustomerProvider>
          <View style={styles.container}>
            <Slot />
            <StatusBar style="auto" />
          </View>
        </CustomerProvider>
        </SmartInboxProvider>
      </AccessibilityProvider>
    </I18nextProvider>
  );
} 

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
