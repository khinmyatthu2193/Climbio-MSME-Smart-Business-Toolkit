// // app/(tabs)/note/note-list.tsx
// import { useFonts } from 'expo-font';
// import { router, useFocusEffect } from 'expo-router';
// import { getAuth } from 'firebase/auth';
// import { collection, deleteDoc, doc, getDocs, orderBy, query } from 'firebase/firestore';
// import React, { useCallback, useState } from 'react';
// import { Alert, FlatList, Image, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { db } from '../../../firebase/firebaseConfig';

// type Note = {
//   id: string;
//   text: string;
//   font: string;
//   color: string;
//   createdAt?: any;
// };

// export default function NoteList() {
//   const [notes, setNotes] = useState<Note[]>([]);
//   const [searchText, setSearchText] = useState('');
//   const [selectedNote, setSelectedNote] = useState<Note | null>(null);

//   // ✅ Load fonts safely
//   const [fontsLoaded] = useFonts({
//     DancingScript: require('../../../assets/fonts/DancingScript-VariableFont_wght.ttf'),
//     RobotoItalic: require('../../../assets/fonts/Roboto-Italic-VariableFont_wdth,wght.ttf'),
//     RobotoVariable: require('../../../assets/fonts/Roboto-VariableFont_wdth,wght.ttf'),
//     UbuntuBold: require('../../../assets/fonts/Ubuntu-Bold.ttf'),
//     UbuntuItalic: require('../../../assets/fonts/Ubuntu-Italic.ttf'),
//     FlavorsRegular: require('../../../assets/fonts/Flavors-Regular.ttf'),
//     SpaceMono: require('../../../assets/fonts/SpaceMono-Regular.ttf'),
//   });

//   if (!fontsLoaded) {
//     return (
//       <SafeAreaView style={styles.container}>
//         <Text style={{ fontSize: 16, textAlign: 'center', marginTop: 40 }}>Loading fonts...</Text>
//       </SafeAreaView>
//     );
//   }

//   // ✅ Fetch notes for the authenticated user
//   const fetchNotes = async () => {
//     const userId = getAuth().currentUser?.uid;
//     if (!userId) return;

//     try {
//       const q = query(collection(db, 'users', userId, 'notes'), orderBy('createdAt', 'desc'));
//       const querySnapshot = await getDocs(q);
//       const data = querySnapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       })) as Note[];
//       setNotes(data);
//     } catch (error) {
//       console.error('Error fetching notes:', error);
//     }
//   };

//   // ✅ Load notes when screen comes into focus
//   useFocusEffect(
//     useCallback(() => {
//       fetchNotes();
//     }, [])
//   );

//   // ✅ Delete note
//   const handleDelete = (id: string) => {
//     const userId = getAuth().currentUser?.uid;
//     if (!userId) {
//       Alert.alert('Not authenticated', 'Please log in to delete notes.');
//       return;
//     }

//     Alert.alert('Delete Note', 'Are you sure you want to delete this note?', [
//       { text: 'Cancel', style: 'cancel' },
//       {
//         text: 'Delete',
//         style: 'destructive',
//         onPress: async () => {
//           try {
//             const noteDocRef = doc(db, 'users', userId, 'notes', id);
//             await deleteDoc(noteDocRef);
//             fetchNotes();
//           } catch (error) {
//             console.error('Error deleting note:', error);
//             Alert.alert('Error', 'Failed to delete the note. Please try again.');
//           }
//         },
//       },
//     ]);
//   };

//   // ✅ Filter notes by search
//   const filteredNotes = notes.filter((note) =>
//     note.text.toLowerCase().includes(searchText.toLowerCase())
//   );

//   // ✅ Render note item
//   const renderItem = ({ item }: { item: Note }) => {
//     const font = item.font || 'System';
//     const color = item.color || '#000';
//     const noteText = item.text.split('\n');
//     const title = noteText[0] || 'Untitled';
//     const preview = noteText.slice(1).join(' ') || 'No additional text';

//     return (
//       <TouchableOpacity
//         style={styles.noteItem}
//         onPress={() => setSelectedNote(item)}
//         activeOpacity={0.8}
//       >
//         <View style={styles.noteHeader}>
//           <View style={{ flex: 1 }}>
//             <Text numberOfLines={1} style={[styles.noteTitle, { fontFamily: font, color: color }]}>
//               {title}
//             </Text>
//             <Text numberOfLines={1} style={[styles.notePreview, { color: color }]}>
//               {preview}
//             </Text>
//           </View>
//           <TouchableOpacity onPress={() => handleDelete(item.id)}>
//             <Text style={styles.deleteIcon}>🗑</Text>
//           </TouchableOpacity>
//         </View>
//         <Text style={styles.timestamp}>
//           {item.createdAt?.toDate ? item.createdAt.toDate().toLocaleDateString() : 'No Date'}
//         </Text>
//       </TouchableOpacity>
//     );
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Header */}
//       <View style={styles.headerRow}>
//         <TouchableOpacity style={styles.backButton} onPress={() => router.replace('/')}>
//           <Image source={require('../../../assets/images/back.png')} style={styles.backImage} />
//         </TouchableOpacity>
//         <Text style={styles.title}>Notes</Text>
//         <TouchableOpacity
//           style={styles.nextButton}
//           onPress={() => router.push('/(tabs)/note/note-write')}
//         >
//           <Image source={require('../../../assets/images/user-plus.png')} style={styles.backImage} />
//         </TouchableOpacity>
//       </View>

//       {/* Search */}
//       <TextInput
//         placeholder="Search"
//         style={styles.searchInput}
//         value={searchText}
//         onChangeText={setSearchText}
//       />

//       {/* Notes list */}
//       <FlatList
//         data={filteredNotes}
//         keyExtractor={(item) => item.id}
//         renderItem={renderItem}
//         contentContainerStyle={{ paddingBottom: 100 }}
//       />

//       {/* FAB */}
//       <TouchableOpacity style={styles.fab} onPress={() => router.push('/(tabs)/note/note-write')}>
//         <Text style={styles.fabText}>✏️</Text>
//       </TouchableOpacity>

//       {/* Modal */}
//       <Modal
//         visible={!!selectedNote}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setSelectedNote(null)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalCard}>
//             <Text
//               style={{
//                 fontFamily: selectedNote?.font && selectedNote?.font !== 'default' ? selectedNote.font : 'System',
//                 color: selectedNote?.color || '#000',
//                 fontSize: 16,
//               }}
//             >
//               {selectedNote?.text}
//             </Text>
//             <TouchableOpacity style={styles.closeButton} onPress={() => setSelectedNote(null)}>
//               <Text style={styles.closeButtonText}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 15 },
//   headerRow: {
//     flexDirection: 'row',
//     alignItems: 'stretch',
//     marginBottom: 20,
//     padding: 18,
//   },
//   backButton: { padding: 10 },
//   backImage: { width: 24, height: 24, tintColor: '#395886', marginLeft: -10 },
//   title: { fontSize: 30, fontWeight: 'bold', marginBottom: 12, color: '#395886', marginRight: 140 },
//   nextButton: { padding: 10, marginLeft: 120 },
//   searchInput: {
//     borderWidth: 2,
//     borderColor: '#ccc',
//     backgroundColor: '#f2f2f2',
//     borderRadius: 10,
//     padding: 10,
//     marginBottom: 10,
//   },
//   noteItem: {
//     borderBottomWidth: 0.5,
//     borderColor: '#ccc',
//     paddingVertical: 12,
//     paddingHorizontal: 10,
//     marginBottom: 8,
//     borderRadius: 8,
//     backgroundColor: '#fff',
//   },
//   noteHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 10,
//   },
//   noteTitle: { fontSize: 16, fontWeight: 'bold', color: '#000' },
//   notePreview: { fontSize: 14, color: '#555' },
//   timestamp: { fontSize: 12, color: '#888', marginTop: 4 },
//   deleteIcon: { fontSize: 20, color: 'red', paddingHorizontal: 8 },
//   fab: {
//     position: 'absolute',
//     bottom: 60,
//     right: 20,
//     backgroundColor: '#b1c9ef',
//     borderRadius: 30,
//     width: 55,
//     height: 55,
//     alignItems: 'center',
//     justifyContent: 'center',
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 5,
//     elevation: 5,
//   },
//   fabText: { fontSize: 24 },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },
//   modalCard: {
//     backgroundColor: '#fff',
//     padding: 20,
//     borderRadius: 12,
//     width: '100%',
//     maxHeight: '80%',
//   },
//   closeButton: {
//     alignSelf: 'flex-end',
//     paddingVertical: 8,
//     paddingHorizontal: 16,
//     backgroundColor: '#395886',
//     borderRadius: 8,
//     marginTop: 20,
//   },
//   closeButtonText: { color: '#fff', fontWeight: 'bold' },
// });

// accessibility function
// app/(tabs)/note/note-list.tsx
// app/(tabs)/note/note-list.tsx
import { useFonts } from 'expo-font';
import { router, useFocusEffect } from 'expo-router';
import * as Speech from 'expo-speech';
import { getAuth } from 'firebase/auth';
import { collection, deleteDoc, doc, getDocs, orderBy, query } from 'firebase/firestore';
import React, { useCallback, useState } from 'react';
import { useTranslation } from "react-i18next";
import {
  AccessibilityInfo,
  Alert,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAccessibility } from '../../../context/accessibility-context';
import { db } from '../../../firebase/firebaseConfig';

type Note = {
  id: string;
  text: string;
  font: string;
  color: string;
  createdAt?: any;
};

export default function NoteList() {
  const { highContrast, largeText, voiceFeedback } = useAccessibility();
  const [notes, setNotes] = useState<Note[]>([]);
  const [searchText, setSearchText] = useState('');
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const { t } = useTranslation();

  const [fontsLoaded] = useFonts({
    DancingScript: require('../../../assets/fonts/DancingScript-VariableFont_wght.ttf'),
    RobotoItalic: require('../../../assets/fonts/Roboto-Italic-VariableFont_wdth,wght.ttf'),
    RobotoVariable: require('../../../assets/fonts/Roboto-VariableFont_wdth,wght.ttf'),
    UbuntuBold: require('../../../assets/fonts/Ubuntu-Bold.ttf'),
    UbuntuItalic: require('../../../assets/fonts/Ubuntu-Italic.ttf'),
    FlavorsRegular: require('../../../assets/fonts/Flavors-Regular.ttf'),
    SpaceMono: require('../../../assets/fonts/SpaceMono-Regular.ttf'),
  });

  const handleFabPress = async () => {
      try {
        const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();
  
        if (voiceFeedback) {
          const msg = "Creating new note order";
          if (isScreenReaderEnabled) {
            AccessibilityInfo.announceForAccessibility(msg);
          } else {
            Speech.speak(msg);
          }
        }
  
        router.push("/(tabs)/note/note-write");
      } catch (error) {
        console.log("Error in handleFabPress", error);
        router.push("/(tabs)/note/note-write");
      }
    };
  

  const fetchNotes = useCallback(async () => {
    const userId = getAuth().currentUser?.uid;
    if (!userId) return;
    try {
      const q = query(collection(db, 'users', userId, 'notes'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Note[];
      setNotes(data);
    } catch (error) {
      console.error('Error fetching notes:', error);
      Alert.alert('Error', 'Failed to fetch notes.');
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchNotes();
    }, [fetchNotes])
  );

  if (!fontsLoaded) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: highContrast ? '#000' : '#fff' }}>
        <Text
          style={{ color: highContrast ? '#fff' : '#000', fontSize: largeText ? 18 : 16 }}
          accessibilityRole="text"
          accessibilityLabel="Loading fonts"
        >
          Loading fonts...
        </Text>
      </SafeAreaView>
    );
  }

  const handleDelete = (id: string) => {
    const userId = getAuth().currentUser?.uid;
    if (!userId) {
      Alert.alert('Not authenticated', 'Please log in to delete notes.');
      return;
    }

    Alert.alert('Delete Note', 'Are you sure you want to delete this note?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            const noteDocRef = doc(db, 'users', userId, 'notes', id);
            await deleteDoc(noteDocRef);
            const isScreenReaderEnabled = await AccessibilityInfo.isScreenReaderEnabled();
            if (isScreenReaderEnabled) {
              AccessibilityInfo.announceForAccessibility('Note deleted');
            }
            fetchNotes();
          } catch (error) {
            console.error('Error deleting note:', error);
            Alert.alert('Error', 'Failed to delete the note. Please try again.');
          }
        },
      },
    ]);
  };

  const filteredNotes = notes.filter((note) =>
    note.text.toLowerCase().includes(searchText.toLowerCase())
  );

  const renderItem = ({ item }: { item: Note }) => {
    const font = item.font || 'System';
    const color = item.color || (highContrast ? '#fff' : '#000');
    const noteText = item.text.split('\n');
    const title = noteText[0] || 'Untitled';
    const preview = noteText.slice(1).join(' ') || 'No additional text';

    return (
      <TouchableOpacity
        style={[styles.noteItem, { backgroundColor: highContrast ? '#000' : '#fff', borderColor: highContrast ? '#fff' : '#ccc' }]}
        onPress={() => setSelectedNote(item)}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={`Note: ${title}`}
        accessibilityHint="Double tap to view note details"
      >
        <View style={styles.noteHeader}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text
              numberOfLines={1}
              style={[styles.noteTitle, { fontFamily: font, color, fontSize: largeText ? 20 : 16 }]}
              accessibilityRole="header"
              accessibilityLabel={`Title: ${title}`}
            >
              {title}
            </Text>
            <Text
              numberOfLines={1}
              style={[styles.notePreview, { color, fontSize: largeText ? 18 : 14 }]}
              accessibilityLabel={`Preview: ${preview}`}
            >
              {preview}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => handleDelete(item.id)}
            accessibilityRole="button"
            accessibilityLabel={`Delete note: ${title}`}
            accessibilityHint="Double tap to delete this note"
          >
            <Text style={[styles.deleteIcon, { fontSize: largeText ? 26 : 20 }]}>🗑</Text>
          </TouchableOpacity>
        </View>
        <Text
          style={[styles.timestamp, { color: highContrast ? '#fff' : '#888', fontSize: largeText ? 16 : 12 }]}
          accessibilityLabel={`Created on ${item.createdAt?.toDate ? item.createdAt.toDate().toLocaleDateString() : 'No Date'}`}
        >
          {item.createdAt?.toDate ? item.createdAt.toDate().toLocaleDateString() : 'No Date'}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: highContrast ? '#000' : '#fff' }]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.replace('/')}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            accessibilityHint="Navigates to the home screen"
          >
            <Image source={require('../../../assets/images/back.png')} style={styles.backImage} />
          </TouchableOpacity>

          <Text style={[styles.title, { color: highContrast ? '#fff' : '#395886', fontSize: largeText ? 36 : 30 }]} accessibilityRole="header">
            {t("Note")} 
          </Text>

          <TouchableOpacity
            style={styles.nextButton}
            onPress={() => router.push('/(tabs)/note/note-write')}
            accessibilityRole="button"
            accessibilityLabel="Create new note"
            accessibilityHint="Opens note editor"
          >
            <Image source={require('../../../assets/images/user-plus.png')} style={styles.backImage} />
          </TouchableOpacity>
        </View>

        {/* Search */}
        <TextInput
          placeholder={t("Search")}
          placeholderTextColor={highContrast ? '#ccc' : '#888'}
          style={[
            styles.searchInput,
            { backgroundColor: highContrast ? '#222' : '#f2f2f2', borderColor: highContrast ? '#fff' : '#ccc', fontSize: largeText ? 18 : 16, color: highContrast ? '#fff' : '#000' }
          ]}
          value={searchText}
          onChangeText={setSearchText}
          accessibilityRole="search"
          accessibilityLabel="Search notes"
          accessibilityHint="Type here to search notes by title or content"
        />

        {/* Notes list */}
        <FlatList
          data={filteredNotes}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 100 }}
          accessibilityRole="list"
          accessibilityLabel={`Notes list with ${filteredNotes.length} items`}
          keyboardShouldPersistTaps="handled"
        />

        {/* FAB */}
        <TouchableOpacity
          style={[styles.fab, { backgroundColor: highContrast ? '#FFD700' : '#b1c9ef' }]}
          // onPress={() => router.push('/(tabs)/note/note-write')}
          // accessibilityRole="button"
          // accessibilityLabel="Add new note"
          // accessibilityHint="Opens note editor"

           onPress={handleFabPress}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Create new note order"
        >
          <Text style={[styles.fabText, { fontSize: largeText ? 28 : 24 }]}>✏️</Text>
        </TouchableOpacity>

        {/* Modal */}
        {selectedNote && (
          <Modal
            visible={true}
            transparent
            animationType="fade"
            onRequestClose={() => setSelectedNote(null)}
            accessibilityViewIsModal
            accessibilityLabel="Note details"
          >
            <View style={styles.modalOverlay}>
              <View style={[styles.modalCard, { backgroundColor: highContrast ? '#000' : '#fff' }]}>
                <Text
                  style={{
                    fontFamily: selectedNote.font && selectedNote.font !== 'default' ? selectedNote.font : 'System',
                    color: selectedNote.color || (highContrast ? '#fff' : '#000'),
                    fontSize: largeText ? 20 : 16,
                  }}
                  accessibilityLabel={`Full note content: ${selectedNote.text}`}
                >
                  {selectedNote.text}
                </Text>
                <TouchableOpacity
                  style={[styles.closeButton, { backgroundColor: highContrast ? '#FFD700' : '#395886' }]}
                  onPress={() => setSelectedNote(null)}
                  accessibilityRole="button"
                  accessibilityLabel="Close note details"
                  accessibilityHint="Closes the note details modal"
                >
                  <Text style={[styles.closeButtonText, { color: highContrast ? '#000' : '#fff' }]}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>

    
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 15 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, padding: 18 },
  backButton: { padding: 10 },
  backImage: { width: 24, height: 24, tintColor: '#395886', marginLeft: -10 },
  title: { fontWeight: 'bold', flex: 1 },
  nextButton: { padding: 10 },
  searchInput: { borderWidth: 2, borderRadius: 10, padding: 10, marginBottom: 10 },
  noteItem: { borderBottomWidth: 0.5, paddingVertical: 12, paddingHorizontal: 10, marginBottom: 8, borderRadius: 8 },
  noteHeader: { flexDirection: 'row', alignItems: 'center' },
  noteTitle: { fontWeight: 'bold' },
  notePreview: {},
  timestamp: { marginTop: 4 },
  deleteIcon: { paddingHorizontal: 8 },
  fab: { position: 'absolute', bottom: 60, right: 20, borderRadius: 30, width: 55, height: 55, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 5, elevation: 5 },
  fabText: {},
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalCard: { padding: 20, borderRadius: 12, width: '100%', maxHeight: '80%' },
  closeButton: { alignSelf: 'flex-end', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, marginTop: 20 },
  closeButtonText: { fontWeight: 'bold' },
});
