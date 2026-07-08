// // File: app/(tabs)/reminder-notification-alert.tsx
// import { collection, getDocs, query, where } from 'firebase/firestore';
// import React, { useEffect, useState } from 'react';
// import { ActivityIndicator, FlatList, Image, StyleSheet, Text, View } from 'react-native';
// import { auth, db } from '../../firebase/firebaseConfig';

// type Reminder = {
//   id: string;
//   customerName: string;
//   customerId: string;
//   note: string;
//   date: string; // ISO format YYYY-MM-DD
//   status: string;
// };

// const ReminderAlert = () => {
//   const [reminders, setReminders] = useState<Reminder[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const load = async () => {
//       try {
//         const user = auth.currentUser;
//         if (!user) {
//           setReminders([]);
//           return;
//         }

//         const q = query(
//           collection(db, 'reminders'),
//           where('userId', '==', user.uid)
//         );
//         const snapshot = await getDocs(q);

//         const data: Reminder[] = snapshot.docs.map(doc => ({
//           id: doc.id,
//           ...doc.data(),
//         })) as Reminder[];

//         setReminders(data);
//       } catch (error) {
//         console.error('Error loading reminders:', error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     load();
//   }, []);

//   const todayISO = new Date().toISOString().split('T')[0];
//   const dueToday = reminders.filter(r => r.date === todayISO && r.status !== 'Done');

//   const renderItem = ({ item }: { item: Reminder }) => (
//     <View style={styles.card}>
//       <View style={styles.row}>
//         <Image
//           source={require('../../assets/images/logo.png')}
//           style={styles.icon}
//         />
//         <Text style={styles.title}>Climbio</Text>
//         <Text style={styles.timeText}>Today</Text>
//       </View>
//       <Text style={styles.message}>
//         {item.customerName} said “{item.note}” on {item.date}
//       </Text>
//     </View>
//   );

//   if (loading) {
//     return (
//       <View style={styles.loadingContainer}>
//         <ActivityIndicator size="large" color="#395886" />
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       {dueToday.length === 0 ? (
//         <View style={styles.emptyContainer}>
//           <Text style={styles.emptyText}>🎉 No reminders due today.</Text>
//         </View>
//       ) : (
//         <FlatList
//           data={dueToday}
//           renderItem={renderItem}
//           keyExtractor={item => item.id}
//           contentContainerStyle={{ paddingBottom: 80 }}
//         />
//       )}
//     </View>
//   );
// };

// export default ReminderAlert;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 18,
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   emptyContainer: {
//     marginTop: 50,
//     alignItems: 'center',
//   },
//   title: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#fff',
//     marginRight: 50,
//   },
//   emptyText: {
//     fontSize: 18,
//     color: '#666',
//   },
//   card: {
//     backgroundColor: '#395886',
//     borderRadius: 10,
//     padding: 12,
//     marginBottom: 12,
//   },
//   row: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 6,
//   },
//   icon: {
//     width: 24,
//     height: 24,
//     tintColor: '#fff',
//   },
//   timeText: {
//     color: '#eee',
//     fontSize: 12,
//     marginRight: 120,
//   },
//   message: {
//     color: '#fff',
//     fontSize: 14,
//     lineHeight: 20,
//   },
// });


// accessibility function
// File: app/(tabs)/reminder-notification-alert.tsx
import { collection, getDocs, query, where } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  useWindowDimensions,
  View
} from 'react-native';
import { auth, db } from '../../firebase/firebaseConfig';

type Reminder = {
  id: string;
  customerName: string;
  customerId: string;
  note: string;
  date: string; // ISO format YYYY-MM-DD
  status: string;
};

const ReminderAlert = () => {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [loading, setLoading] = useState(true);
  const { fontScale } = useWindowDimensions();

  useEffect(() => {
    const load = async () => {
      try {
        const user = auth.currentUser;
        if (!user) {
          setReminders([]);
          return;
        }

        const q = query(
          collection(db, 'reminders'),
          where('userId', '==', user.uid)
        );
        const snapshot = await getDocs(q);

        const data: Reminder[] = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        })) as Reminder[];

        setReminders(data);
      } catch (error) {
        console.error('Error loading reminders:', error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const todayISO = new Date().toISOString().split('T')[0];
  const dueToday = reminders.filter(r => r.date === todayISO && r.status !== 'Done');

  const renderItem = ({ item }: { item: Reminder }) => (
    <View
      style={styles.card}
      accessible
      accessibilityLabel={`Reminder for ${item.customerName}. Note: ${item.note}. Due on ${item.date}`}
    >
      <View style={styles.row}>
        <Image
          source={require('../../assets/images/logo.png')}
          style={styles.icon}
          accessibilityIgnoresInvertColors
          accessibilityLabel="Climbio logo"
        />
        <Text style={styles.title} accessibilityRole="header">
          Climbio
        </Text>
        <Text style={styles.timeText}>Today</Text>
      </View>
      <Text
        style={[styles.message, { fontSize: 14 * fontScale }]}
        accessibilityRole="text"
      >
        {item.customerName} said “{item.note}” on {item.date}
      </Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator
          size="large"
          color="#395886"
          accessibilityLabel="Loading reminders"
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {dueToday.length === 0 ? (
        <View
          style={styles.emptyContainer}
          accessible
          accessibilityLabel="No reminders due today"
        >
          <Text style={styles.emptyText}>🎉 No reminders due today.</Text>
        </View>
      ) : (
        <FlatList
          data={dueToday}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingBottom: 80 }}
          accessibilityRole="list"
          accessibilityLabel="Reminders due today"
        />
      )}
    </View>
  );
};

export default ReminderAlert;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    marginTop: 50,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    flexShrink: 1, // prevents cutoff in large text mode
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#395886',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
    alignItems: 'center',
  },
  icon: {
    width: 24,
    height: 24,
    tintColor: '#fff',
    marginRight: 8,
  },
  timeText: {
    color: '#eee',
    fontSize: 12,
    flexShrink: 1,
  },
  message: {
    color: '#fff',
    fontSize: 14,
    lineHeight: 20,
  },
});
