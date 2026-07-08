// import Ionicons from '@expo/vector-icons/Ionicons';
// import { useRouter } from "expo-router";
// import { getAuth } from 'firebase/auth';
// import { addDoc, collection, onSnapshot, orderBy, query } from 'firebase/firestore';
// import React, { useEffect, useState } from 'react';
// import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import { db } from '../../firebase/firebaseConfig';

// type Calculation = {
//   expression: string;
//   timestamp: number;
// };

// export default function Calculator() {
//   const [input, setInput] = useState('0');
//   const [history, setHistory] = useState<Calculation[]>([]);
//   const [showHistory, setShowHistory] = useState(false);
//   const router = useRouter();

//   // Get the current logged-in user's ID
//   const getUserId = () => {
//     const auth = getAuth();
//     return auth.currentUser ? auth.currentUser.uid : null;
//   };

//   // Handle button press (either number or operator)
//   const handlePress = (val: string) => {
//     if (input === '0' && !['+', '-', '×', '÷', '.'].includes(val)) {
//       setInput(val); // Replace '0' with the pressed value (except operators)
//     } else if (['+', '-', '×', '÷'].includes(val) && ['+', '-', '×', '÷'].includes(input[input.length - 1])) {
//       return; // Prevent consecutive operators
//     } else {
//       setInput(input + val); // Append the pressed value to the input
//     }
//   };

//   // Clear the input
//   const clearAll = () => setInput('0');

//   // Backspace functionality (delete last character)
//   const backspace = () => setInput(input.length > 1 ? input.slice(0, -1) : '0');

//   // Evaluate the input expression
//   const calculate = async () => {
//     try {
//       // Replace custom operators with standard ones for evaluation
//       const expression = input.replace(/×/g, '*').replace(/÷/g, '/');
//       const result = eval(expression); // Evaluate the expression
//       const resultText = `${input} = ${result}`;
//       setInput(String(result)); // Update input with the result

//       // Get current user ID and store the calculation
//       const userId = getUserId();
//       if (userId) {
//         await addDoc(collection(db, 'users', userId, 'calculations'), {
//           expression: resultText,
//           timestamp: Date.now(),
//         });
//       }
//     } catch {
//       setInput('Error'); // Show error message if invalid expression
//     }
//   };

//   // Fetch calculation history from Firestore
//   useEffect(() => {
//     const userId = getUserId();
//     if (!userId) return;

//     const q = query(collection(db, 'users', userId, 'calculations'), orderBy('timestamp', 'desc'));
//     const unsubscribe = onSnapshot(q, (snapshot) => {
//       const allHistory = snapshot.docs.map((doc) => doc.data() as Calculation);
//       setHistory(allHistory);
//     });
//     return () => unsubscribe();
//   }, []);

//   // Render a calculator button
//   const renderButton = (label: string, onPress?: () => void, style?: any) => (
//     <TouchableOpacity
//       style={[styles.button, style]}
//       onPress={onPress || (() => handlePress(label))}
//     >
//       <Text style={styles.buttonText}>{label}</Text>
//     </TouchableOpacity>
//   );

//   return (
//     <View style={styles.container}>
//       <View style={styles.headerRow}>
//         <TouchableOpacity style={styles.backButton} onPress={() => router.replace('/')}>
//           <Image source={require('../../assets/images/back.png')} style={styles.backImage} />
//         </TouchableOpacity>
//         <Text style={styles.title}>Calculator</Text>
//         <TouchableOpacity style={styles.backButton} onPress={() => router.push("/(tabs)/reminder-notification")}>
//           {/* Add icon if needed */}
//         </TouchableOpacity>
//       </View>

//       {/* Top bar with history icon */}
//       <View style={styles.topBar}>
//         <TouchableOpacity onPress={() => setShowHistory(!showHistory)}>
//           <Ionicons name="menu-outline" size={28} color="#333" />
//         </TouchableOpacity>
//       </View>

//       {/* History view (slide over or panel) */}
//       {showHistory && (
//         <View style={styles.historyOverlay}>
//           <ScrollView>
//             {history.map((item, index) => (
//               <Text key={index} style={styles.historyItem}>
//                 {item.expression}
//               </Text>
//             ))}
//           </ScrollView>
//         </View>
//       )}

//       {/* Display */}
//       <View style={styles.display}>
//         <Text style={styles.displayText}>{input}</Text>
//       </View>

//       {/* Calculator keypad */}
//       <View style={styles.keypad}>
//         <View style={styles.row}>
//           {renderButton('AC', clearAll, styles.grayButton)}
//           {renderButton('⌫', backspace, styles.grayButton)}
//           {renderButton('%')}
//           {renderButton('÷', undefined, styles.opButton)}
//         </View>
//         <View style={styles.row}>
//           {renderButton('7')}
//           {renderButton('8')}
//           {renderButton('9')}
//           {renderButton('×', undefined, styles.opButton)}
//         </View>
//         <View style={styles.row}>
//           {renderButton('4')}
//           {renderButton('5')}
//           {renderButton('6')}
//           {renderButton('-', undefined, styles.opButton)}
//         </View>
//         <View style={styles.row}>
//           {renderButton('1')}
//           {renderButton('2')}
//           {renderButton('3')}
//           {renderButton('+', undefined, styles.opButton)}
//         </View>
//         <View style={styles.row}>
//           {renderButton('+/-')}
//           {renderButton('0')}
//           {renderButton('.')}
//           {renderButton('=', calculate, styles.equalsButton)}
//         </View>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#eef1f8', padding: 20 },
//   topBar: {
//     paddingHorizontal: 20,
//     paddingTop: 2,
//     paddingBottom: 5,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   historyOverlay: {
//     position: 'absolute',
//     top: 200, // below topBar
//     left: 20,
//     right: 20,
//     backgroundColor: '#fff',
//     padding: 15,
//     borderRadius: 12,
//     maxHeight: 250, // prevents covering whole screen
//     shadowColor: '#000',
//     shadowOpacity: 0.2,
//     shadowRadius: 6,
//     elevation: 5,
//     zIndex: 999, // make sure it’s above other elements
//   },
//   historyItem: {
//     fontSize: 16,
//     paddingVertical: 4,
//     borderBottomWidth: 1,
//     borderColor: '#eee',
//   },
//   display: {
//     borderRadius: 20,
//     padding: 20,
//     alignItems: 'flex-end',
//     marginTop: 80,
//     marginBottom: 50,
//   },
//   displayText: {
//     fontSize: 36,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   keypad: {
//     marginTop: 'auto',
//     padding: 10,
//     paddingBottom: 150,
//   },
//   row: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   button: {
//     flex: 1,
//     margin: 6,
//     backgroundColor: '#f9f9f9',
//     borderRadius: 16,
//     paddingVertical: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//     shadowColor: '#000',
//     shadowOpacity: 0.05,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   buttonText: {
//     fontSize: 20,
//     fontWeight: '600',
//     color: '#333',
//   },
//   opButton: {
//     backgroundColor: '#dce4ff',
//   },
//   equalsButton: {
//     backgroundColor: '#6c63ff',
//   },
//   grayButton: {
//     backgroundColor: '#ddd',
//   },
//   backImage: { width: 24, height: 24, tintColor: '#395886' },
//   headerRow: { flexDirection: 'row', alignItems: 'stretch', marginBottom: 20, marginTop: 30 },
//   backButton: { padding: 10 },
//   title: { fontSize: 30, fontWeight: 'bold', marginBottom: 12, color: '#395886', marginRight: 140 },
// });


// accessibiltiy function
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from "expo-router";
import * as Speech from "expo-speech";
import { getAuth } from 'firebase/auth';
import { addDoc, collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { useTranslation } from "react-i18next";
import {
  AccessibilityInfo,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useAccessibility } from "../../context/accessibility-context";
import { db } from '../../firebase/firebaseConfig';

type Calculation = {
  expression: string;
  timestamp: number;
};

export default function Calculator() {
  const [input, setInput] = useState('0');
  const [history, setHistory] = useState<Calculation[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const router = useRouter();
  const { highContrast, largeText, voiceFeedback } = useAccessibility();
  const { t } = useTranslation();

  const speak = async (msg: string) => {
    if (!voiceFeedback) return;
    const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();
    if (isScreenReaderEnabled) {
      AccessibilityInfo.announceForAccessibility(msg);
    } else {
      Speech.speak(msg);
    }
  };

  // Get the current logged-in user's ID
  const getUserId = () => {
    const auth = getAuth();
    return auth.currentUser ? auth.currentUser.uid : null;
  };

  // Handle button press (either number or operator)
  const handlePress = (val: string) => {
    if (input === '0' && !['+', '-', '×', '÷', '.'].includes(val)) {
      setInput(val);
    } else if (
      ['+', '-', '×', '÷'].includes(val) &&
      ['+', '-', '×', '÷'].includes(input[input.length - 1])
    ) {
      return;
    } else {
      setInput(input + val);
    }
    speak(`Pressed ${val}`);
  };

  // Clear the input
  const clearAll = () => {
    setInput('0');
    speak("Cleared all");
  };

  // Backspace functionality (delete last character)
  const backspace = () => {
    const newInput = input.length > 1 ? input.slice(0, -1) : '0';
    setInput(newInput);
    speak("Deleted last digit");
  };

  // Evaluate the input expression
  const calculate = async () => {
    try {
      const expression = input.replace(/×/g, '*').replace(/÷/g, '/');
      const result = eval(expression);
      const resultText = `${input} = ${result}`;
      setInput(String(result));
      speak(`Result is ${result}`);

      const userId = getUserId();
      if (userId) {
        await addDoc(collection(db, 'users', userId, 'calculations'), {
          expression: resultText,
          timestamp: Date.now(),
        });
      }
    } catch {
      setInput('Error');
      speak("Error in calculation");
    }
  };

  // Fetch calculation history from Firestore
  useEffect(() => {
    const userId = getUserId();
    if (!userId) return;

    const q = query(
      collection(db, 'users', userId, 'calculations'),
      orderBy('timestamp', 'desc')
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const allHistory = snapshot.docs.map((doc) => doc.data() as Calculation);
      setHistory(allHistory);
    });
    return () => unsubscribe();
  }, []);

  // Render a calculator button
  const renderButton = (
    label: string,
    onPress?: () => void,
    style?: any
  ) => (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={onPress || (() => handlePress(label))}
      accessible={true}
      accessibilityRole="button"
      accessibilityLabel={`Button ${label}`}
    >
      <Text
        style={[
          styles.buttonText,
          largeText && { fontSize: 26 },
          highContrast && { color: "#fff" },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View
      style={[
        styles.container,
        highContrast && { backgroundColor: "#000" },
      ]}
      accessible={true}
      accessibilityLabel="Calculator screen"
      accessibilityHint="Perform calculations with buttons below"
    >
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            speak("Going back");
            router.replace('/');
          }}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Image
            source={require('../../assets/images/back.png')}
            style={[
              styles.backImage,
              highContrast && { tintColor: "#FFD700" },
            ]}
          />
        </TouchableOpacity>

        <Text
          style={[
            styles.title,
            largeText && { fontSize: 36},
            highContrast && { color: "#fff" },
          ]}
          accessibilityRole="header"
        >
          {t("Calculator")}
        </Text>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            speak("Opening reminders");
            router.push("/(tabs)/reminder-notification");
          }}
          accessibilityRole="button"
          accessibilityLabel="Open reminders"
        />
      </View>

      {/* Top bar with history icon */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => {
            setShowHistory(!showHistory);
            speak(showHistory ? "Hiding history" : "Showing history");
          }}
          accessibilityRole="button"
          accessibilityLabel="Toggle calculation history"
        >
          <Ionicons
            name="menu-outline"
            size={28}
            color={highContrast ? "#FFD700" : "#333"}
          />
        </TouchableOpacity>
      </View>

      {/* History view */}
      {showHistory && (
        <View
          style={[
            styles.historyOverlay,
            highContrast && { backgroundColor: "#222" },
          ]}
          accessible={true}
          accessibilityLabel="Calculation history"
        >
          <ScrollView>
            {history.map((item, index) => (
              <Text
                key={index}
                style={[
                  styles.historyItem,
                  largeText && { fontSize: 20 },
                  highContrast && { color: "#fff" },
                ]}
              >
                {item.expression}
              </Text>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Display */}
      <View
        style={styles.display}
        accessible={true}
        accessibilityLabel={`Current input ${input}`}
      >
        <Text
          style={[
            styles.displayText,
            largeText && { fontSize: 42 },
            highContrast && { color: "#FFD700" },
          ]}
        >
          {input}
        </Text>
      </View>

      {/* Calculator keypad */}
      <View style={styles.keypad}>
        <View style={styles.row}>
          {renderButton('AC', clearAll, styles.grayButton)}
          {renderButton('⌫', backspace, styles.grayButton)}
          {renderButton('%')}
          {renderButton('÷', undefined, styles.opButton)}
        </View>
        <View style={styles.row}>
          {renderButton('7')}
          {renderButton('8')}
          {renderButton('9')}
          {renderButton('×', undefined, styles.opButton)}
        </View>
        <View style={styles.row}>
          {renderButton('4')}
          {renderButton('5')}
          {renderButton('6')}
          {renderButton('-', undefined, styles.opButton)}
        </View>
        <View style={styles.row}>
          {renderButton('1')}
          {renderButton('2')}
          {renderButton('3')}
          {renderButton('+', undefined, styles.opButton)}
        </View>
        <View style={styles.row}>
          {renderButton('+/-')}
          {renderButton('0')}
          {renderButton('.')}
          {renderButton('=', calculate, styles.equalsButton)}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#eef1f8', padding: 20 },
  topBar: {
    paddingHorizontal: 20,
    paddingTop: 2,
    paddingBottom: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  historyOverlay: {
    position: 'absolute',
    top: 200,
    left: 20,
    right: 20,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    maxHeight: 250,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
    zIndex: 999,
  },
  historyItem: {
    fontSize: 16,
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  display: {
    borderRadius: 20,
    padding: 20,
    alignItems: 'flex-end',
    marginTop: 80,
    marginBottom: 50,
  },
  displayText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#333',
  },
  keypad: {
    marginTop: 'auto',
    padding: 10,
    paddingBottom: 150,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    margin: 6,
    backgroundColor: '#f9f9f9',
    borderRadius: 16,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },
  opButton: {
    backgroundColor: '#dce4ff',
  },
  equalsButton: {
    backgroundColor: '#6c63ff',
  },
  grayButton: {
    backgroundColor: '#ddd',
  },
  backImage: { width: 24, height: 24, tintColor: '#395886' },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    marginBottom: 20,
    marginTop: 30,
  },
  backButton: { padding: 10 },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#395886',
    marginRight: 140,
  },
});
