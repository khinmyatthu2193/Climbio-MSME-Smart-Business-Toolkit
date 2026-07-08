
// // File: reminder-alert-popup.tsx
// import { Audio } from 'expo-av';
// import { collection, getDocs } from 'firebase/firestore';
// import React, { useEffect, useRef, useState } from 'react';
// import { Animated, StyleSheet, Text, TouchableOpacity, Vibration } from 'react-native';
// import { auth, db } from '../../firebase/firebaseConfig';

// type Reminder = {
//   id: string;
//   customerName: string;
//   customerId: string;
//   note: string;
//   date: string;
//   status: string;
// };

// const ReminderAlertPopup = () => {
//   const [visible, setVisible] = useState(false);
//   const [reminders, setReminders] = useState<Reminder[]>([]);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [slideAnim] = useState(new Animated.Value(-100)); // Slide from top
//   const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

//   // Load reminders from Firestore and filter locally
//   useEffect(() => {
//     const load = async () => {
//       try {
//         const user = auth.currentUser;
//         if (!user) return;

//         const remindersRef = collection(db, 'users', user.uid, 'reminders');
//         const snapshot = await getDocs(remindersRef);
//         const data: Reminder[] = snapshot.docs.map(doc => ({
//           id: doc.id,
//           ...doc.data(),
//         })) as Reminder[];

//         const today = new Date().toISOString().split('T')[0];
//         const dueToday = data.filter(r => r.date === today && r.status !== 'Done');

//         if (dueToday.length > 0) {
//           setReminders(dueToday);
//           setVisible(true);
//           triggerSlideIn();
//           triggerAlert();
//           startReminderLoop(dueToday.length);
//         }
//       } catch (err) {
//         console.error('Error loading reminders:', err);
//       }
//     };

//     load();

//     return () => {
//       if (intervalRef.current) clearInterval(intervalRef.current);
//     };
//   }, []);

//   const triggerSlideIn = () => {
//     Animated.timing(slideAnim, {
//       toValue: 0,
//       duration: 500,
//       useNativeDriver: true,
//     }).start();
//   };

//   const triggerSlideOut = () => {
//     Animated.timing(slideAnim, {
//       toValue: -100,
//       duration: 500,
//       useNativeDriver: true,
//     }).start(() => {
//       setVisible(false);
//       setCurrentIndex(0);
//       setReminders([]);
//     });
//   };

//   const triggerAlert = async () => {
//     Vibration.vibrate(300);
//     try {
//       const { sound } = await Audio.Sound.createAsync(
//         require('../../assets/sounds/notification.wav')
//       );
//       await sound.playAsync();
//     } catch (error) {
//       console.warn('Sound play failed:', error);
//     }
//   };

//   const startReminderLoop = (length: number) => {
//     intervalRef.current = setInterval(() => {
//       setCurrentIndex(prevIndex => {
//         const nextIndex = prevIndex + 1;
//         if (nextIndex < length) {
//           triggerAlert();
//           return nextIndex;
//         } else {
//           if (intervalRef.current) clearInterval(intervalRef.current);
//           triggerSlideOut();
//           return prevIndex;
//         }
//       });
//     }, 5000);
//   };

//   if (!visible || reminders.length === 0) return null;

//   const reminder = reminders[currentIndex];

//   return (
//     <Animated.View style={[styles.container, { transform: [{ translateY: slideAnim }] }]}>
//       <Text style={styles.text}>
//         🔔 {reminder.customerName} said “{reminder.note}” on {reminder.date}
//       </Text>
//       <TouchableOpacity onPress={triggerSlideOut}>
//         <Text style={styles.close}>✕</Text>
//       </TouchableOpacity>
//     </Animated.View>
//   );
  
// };


// export default ReminderAlertPopup;

// const styles = StyleSheet.create({
//   container: {
//     position: 'absolute',
//     top: 0,
//     left: 10,
//     right: 10,
//     backgroundColor: '#395886',
//     padding: 12,
//     borderRadius: 8,
//     marginTop: 40,
//     zIndex: 1000,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOpacity: 0.3,
//     shadowRadius: 6,
//     shadowOffset: { width: 0, height: 3 },
//   },
//   text: {
//     color: '#fff',
//     flex: 1,
//     paddingRight: 10,
//     fontSize: 15,
//   },
//   close: {
//     color: '#fff',
//     fontSize: 18,
//     paddingHorizontal: 8,
//   },
// });


// accessibility function
// File: reminder-alert-popup.tsx
import { Audio } from 'expo-av';
import { collection, getDocs } from 'firebase/firestore';
import React, { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  Vibration,
} from 'react-native';
import { auth, db } from '../../firebase/firebaseConfig';

type Reminder = {
  id: string;
  customerName: string;
  customerId: string;
  note: string;
  date: string;
  status: string;
};

const ReminderAlertPopup = () => {
  const [visible, setVisible] = useState(false);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slideAnim] = useState(new Animated.Value(-100));
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const user = auth.currentUser;
        if (!user) return;

        const remindersRef = collection(db, 'users', user.uid, 'reminders');
        const snapshot = await getDocs(remindersRef);
        const data: Reminder[] = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        })) as Reminder[];

        const today = new Date().toISOString().split('T')[0];
        const dueToday = data.filter(r => r.date === today && r.status !== 'Done');

        if (dueToday.length > 0) {
          setReminders(dueToday);
          setVisible(true);
          triggerSlideIn();
          triggerAlert();
          startReminderLoop(dueToday.length);

          // 📢 Announce to screen readers
          AccessibilityInfo.announceForAccessibility(
            `You have ${dueToday.length} reminder${dueToday.length > 1 ? 's' : ''} due today`
          );
        }
      } catch (err) {
        console.error('Error loading reminders:', err);
      }
    };

    load();

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const triggerSlideIn = () => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  const triggerSlideOut = () => {
    Animated.timing(slideAnim, {
      toValue: -100,
      duration: 500,
      useNativeDriver: true,
    }).start(() => {
      setVisible(false);
      setCurrentIndex(0);
      setReminders([]);
    });
  };

  const triggerAlert = async () => {
    Vibration.vibrate(300);
    try {
      const { sound } = await Audio.Sound.createAsync(
        require('../../assets/sounds/notification.wav')
      );
      await sound.playAsync();
    } catch (error) {
      console.warn('Sound play failed:', error);
    }
  };

  const startReminderLoop = (length: number) => {
    intervalRef.current = setInterval(() => {
      setCurrentIndex(prevIndex => {
        const nextIndex = prevIndex + 1;
        if (nextIndex < length) {
          triggerAlert();
          return nextIndex;
        } else {
          if (intervalRef.current) clearInterval(intervalRef.current);
          triggerSlideOut();
          return prevIndex;
        }
      });
    }, 5000);
  };

  if (!visible || reminders.length === 0) return null;

  const reminder = reminders[currentIndex];

  return (
    <Animated.View
      style={[styles.container, { transform: [{ translateY: slideAnim }] }]}
      accessibilityRole="alert"
      accessibilityLabel={`Reminder alert. ${reminder.customerName} said ${reminder.note} on ${reminder.date}.`}
    >
      <Text
        style={styles.text}
        accessible
        accessibilityLabel={`${reminder.customerName} reminder: ${reminder.note} on ${reminder.date}`}
      >
        🔔 {reminder.customerName} said “{reminder.note}” on {reminder.date}
      </Text>

      <TouchableOpacity
        onPress={triggerSlideOut}
        accessibilityRole="button"
        accessibilityLabel="Close reminder alert"
      >
        <Text style={styles.close}>✕</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default ReminderAlertPopup;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 10,
    right: 10,
    backgroundColor: '#395886',
    padding: 12,
    borderRadius: 8,
    marginTop: 40,
    zIndex: 1000,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  text: {
    color: '#fff',
    flex: 1,
    paddingRight: 10,
    fontSize: 15,
  },
  close: {
    color: '#fff',
    fontSize: 18,
    paddingHorizontal: 8,
  },
});
