// import { router } from 'expo-router';
// import { getAuth } from 'firebase/auth';
// import { addDoc, collection, Timestamp } from 'firebase/firestore';
// import { useState } from 'react';
// import {
//   Alert,
//   FlatList,
//   Image,
//   KeyboardAvoidingView,
//   Platform,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import { db } from '../../../firebase/firebaseConfig';

// // Fonts must match names you registered in _layout.tsx
// const fonts = ['default', 'DancingScript', 'RobotoItalic', 'UbuntuItalic', 'FlavorsRegular', 'SpaceMono'];
// const colors = ['#000000', '#FF5733', '#395886', '#4CAF50', '#9C27B0', '#C0C0C0', '#FFFFFF', '#008000', '#800080'];

// export default function NoteWrite() {
//   const [note, setNote] = useState('');
//   const [colorPickerVisible, setColorPickerVisible] = useState(false);
//   const [selectedColor, setSelectedColor] = useState('#000000');
//   const [selectedFont, setSelectedFont] = useState('default');

//   const handleSave = async () => {
//     if (!note.trim()) {
//       Alert.alert('Note is empty', 'Please write something.');
//       return;
//     }

//     const userId = getAuth().currentUser?.uid;
//     if (!userId) {
//       Alert.alert('Not authenticated', 'Please log in to save notes.');
//       return;
//     }

//     try {
//       await addDoc(collection(db, 'users', userId, 'notes'), {
//         text: note,
//         font: selectedFont,
//         color: selectedColor,
//         createdAt: Timestamp.now(),
//       });
//       Alert.alert('Saved successfully');
//       setNote('');
//       router.replace('/(tabs)/note/note-list');
//     } catch (error: any) {
//       console.error('Save error:', error);
//       Alert.alert('Save error', error.message || 'Unknown error');
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.select({ ios: 'padding', android: undefined })}
//     >
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => router.replace('/')}>
//           <Image source={require('../../../assets/images/back.png')} style={styles.backImage} />
//         </TouchableOpacity>
//         <Text style={styles.title}>New Note</Text>
//         <TouchableOpacity onPress={handleSave}>
//           <Text style={styles.doneButton}>Done</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Toolbar */}
//       <View style={styles.toolbar}>
//         <TouchableOpacity onPress={() => setColorPickerVisible(!colorPickerVisible)}>
//           <Image source={require('../../../assets/images/pencil.png')} style={styles.pencilIcon} />
//         </TouchableOpacity>

//         <FlatList
//           data={fonts}
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           keyExtractor={(item) => item}
//           renderItem={({ item }) => (
//             <TouchableOpacity onPress={() => setSelectedFont(item)}>
//               <Text style={[styles.fontOption, { fontFamily: item === 'default' ? undefined : item }]}>
//                 {item}
//               </Text>
//             </TouchableOpacity>
//           )}
//         />
//       </View>

//       {/* Color Picker */}
//       {colorPickerVisible && (
//         <View style={styles.colorPicker}>
//           {colors.map((color) => (
//             <TouchableOpacity
//               key={color}
//               style={[
//                 styles.colorDot,
//                 { backgroundColor: color, borderWidth: selectedColor === color ? 2 : 0 },
//               ]}
//               onPress={() => {
//                 setSelectedColor(color);
//                 setColorPickerVisible(false);
//               }}
//             />
//           ))}
//         </View>
//       )}

//       {/* Note Input */}
//       <TextInput
//         placeholder="Write your note here..."
//         value={note}
//         onChangeText={setNote}
//         multiline
//         style={[
//           styles.input,
//           { color: selectedColor, fontFamily: selectedFont === 'default' ? undefined : selectedFont },
//         ]}
//         autoFocus
//       />
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fefefe',
//     padding: 18,
//   },
//   header: {
//     paddingTop: 40,
//     paddingBottom: 20,
//     paddingHorizontal: 20,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     backgroundColor: '#f9f9f9',
//     borderBottomWidth: 1,
//     borderColor: '#eee',
//   },
//   backImage: {
//     width: 24,
//     height: 24,
//     tintColor: '#395886',
//   },
//   title: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#395886',
//   },
//   doneButton: {
//     fontSize: 16,
//     color: '#395886',
//     fontWeight: '600',
//   },
//   input: {
//     flex: 1,
//     padding: 20,
//     fontSize: 16,
//     textAlignVertical: 'top',
//   },
//   toolbar: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 10,
//     paddingVertical: 5,
//     backgroundColor: '#f4f4f4',
//     borderBottomWidth: 1,
//     borderColor: '#ddd',
//   },
//   pencilIcon: {
//     width: 24,
//     height: 24,
//     marginRight: 10,
//   },
//   fontOption: {
//     fontSize: 14,
//     marginHorizontal: 8,
//     paddingVertical: 4,
//     paddingHorizontal: 6,
//     borderRadius: 5,
//     backgroundColor: '#eaeaea',
//   },
//   colorPicker: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     paddingVertical: 10,
//   },
//   colorDot: {
//     width: 28,
//     height: 28,
//     borderRadius: 14,
//     marginHorizontal: 6,
//     borderColor: '#000',
//   },
// });

// accessibility function
import { router } from 'expo-router';
import * as Speech from 'expo-speech';
import { getAuth } from 'firebase/auth';
import { addDoc, collection, Timestamp } from 'firebase/firestore';
import { useState } from 'react';
import { useTranslation } from "react-i18next";
import {
  AccessibilityInfo,
  Alert,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useAccessibility } from '../../../context/accessibility-context';
import { db } from '../../../firebase/firebaseConfig';

const fonts = ['default', 'DancingScript', 'RobotoItalic', 'UbuntuItalic', 'FlavorsRegular', 'SpaceMono'];
const colors = ['#000000', '#FF5733', '#395886', '#4CAF50', '#9C27B0', '#C0C0C0', '#FFFFFF', '#008000', '#800080'];

export default function NoteWrite() {
  const { highContrast, largeText, voiceFeedback } = useAccessibility();

  const [note, setNote] = useState('');
  const [colorPickerVisible, setColorPickerVisible] = useState(false);
  const [selectedColor, setSelectedColor] = useState('#000000');
  const [selectedFont, setSelectedFont] = useState('default');
 const { t } = useTranslation();
  // Unified function for voice feedback
  const speak = (message: string) => {
    if (!voiceFeedback) return;
    AccessibilityInfo.announceForAccessibility(message);
    Speech.speak(message);
  };


  const handleSave = async () => {
    if (!note.trim()) {
      Alert.alert('Note is empty', 'Please write something.');
      speak('Please write something.');
      return;
    }

    const userId = getAuth().currentUser?.uid;
    if (!userId) {
      Alert.alert('Not authenticated', 'Please log in to save notes.');
      speak('You must be logged in to save notes.');
      return;
    }

    try {
      await addDoc(collection(db, 'users', userId, 'notes'), {
        text: note,
        font: selectedFont,
        color: selectedColor,
        createdAt: Timestamp.now(),
      });

      Alert.alert('Saved successfully');
      speak('Note saved successfully');
      setNote('');
      router.replace('/(tabs)/note/note-list');
    } catch (error: any) {
      console.error('Save error:', error);
      Alert.alert('Save error', error.message || 'Unknown error');
      speak('Failed to save note');
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, highContrast && { backgroundColor: '#000' }]}
      behavior={Platform.select({ ios: 'padding', android: undefined })}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.replace('/')}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Image
            source={require('../../../assets/images/back.png')}
            style={[styles.backImage, highContrast && { tintColor: '#FFD700' }]}
          />
        </TouchableOpacity>

        <Text
          style={[
            styles.title,
            largeText && { fontSize: 28 },
            highContrast && { color: '#fff' },
          ]}
          accessibilityRole="header"
        >
          {t("New Note")}
        </Text>

        <TouchableOpacity
          onPress={handleSave}
          accessibilityRole="button"
          accessibilityLabel="Save note"
        >
          <Text style={[styles.doneButton, largeText && { fontSize: 18 }]}>{t("Done")}</Text>
        </TouchableOpacity>
      </View>

     

      {/* Toolbar */}
      <View style={styles.toolbar}>
        <TouchableOpacity
          onPress={() => setColorPickerVisible(!colorPickerVisible)}
          accessibilityRole="button"
          accessibilityLabel="Pick note color"
        >
          <Image source={require('../../../assets/images/pencil.png')} style={styles.pencilIcon} />
        </TouchableOpacity>

        <FlatList
          data={fonts}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => {
                setSelectedFont(item);
                speak(`Font selected: ${item}`);
              }}
              accessibilityRole="button"
              accessibilityLabel={`Select font ${item}`}
            >
              <Text
                style={[
                  styles.fontOption,
                  { fontFamily: item === 'default' ? undefined : item },
                  highContrast && { color: '#FFD700' },
                  largeText && { fontSize: 18 },
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Color Picker */}
      {colorPickerVisible && (
        <View style={styles.colorPicker}>
          {colors.map((color) => (
            <TouchableOpacity
              key={color}
              style={[
                styles.colorDot,
                { backgroundColor: color, borderWidth: selectedColor === color ? 2 : 0 },
              ]}
              onPress={() => {
                setSelectedColor(color);
                setColorPickerVisible(false);
                speak(`Color selected: ${color}`);
              }}
              accessibilityRole="button"
              accessibilityLabel={`Select color ${color}`}
            />
          ))}
        </View>
      )}

      {/* Note Input */}
      <TextInput
        placeholder={t("Write your note here...")}
        placeholderTextColor={highContrast ? '#aaa' : '#666'}
        value={note}
        onChangeText={setNote}
        multiline
        autoFocus
        style={[
          styles.input,
          { color: selectedColor, fontFamily: selectedFont === 'default' ? undefined : selectedFont },
          highContrast && { backgroundColor: '#222', color: '#fff' },
          largeText && { fontSize: 18 },
        ]}
        accessibilityLabel="Enter note content"
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 18 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 20,
    marginTop:20,
  },
  backImage: { width: 24, height: 24, tintColor: '#395886' },
  title: { fontSize: 20, fontWeight: 'bold', color: '#395886' },
  doneButton: { fontSize: 16, color: '#395886', fontWeight: '600' },
  input: { flex: 1, padding: 20, fontSize: 16, textAlignVertical: 'top', marginTop: 15 },
  toolbar: { flexDirection: 'row', alignItems: 'center', paddingVertical: 5, marginBottom: 10 },
  pencilIcon: { width: 24, height: 24, marginRight: 10 },
  fontOption: { fontSize: 14, marginHorizontal: 8, paddingVertical: 4, paddingHorizontal: 6, borderRadius: 5, backgroundColor: '#eaeaea' },
  colorPicker: { flexDirection: 'row', justifyContent: 'center', paddingVertical: 10 },
  colorDot: { width: 28, height: 28, borderRadius: 14, marginHorizontal: 6, borderColor: '#000' },
  fab: { position: 'absolute', bottom: 60, right: 20, borderRadius: 30, width: 55, height: 55, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 5, elevation: 5 },
  fabText: { fontSize: 24, color: '#fff' },
});
