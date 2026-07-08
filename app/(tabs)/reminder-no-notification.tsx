// // File: app/(tabs)/reminder-no-notification.tsx

// import React from 'react';
// import { Image, StyleSheet, Text, View } from 'react-native';

// export default function ReminderNoNotification() {
//   return (
//     <View style={styles.container}>
//       <Image
//         source={require('../../assets/images/silent.png')} // replace with your crossed bell image
//         style={styles.image}
//         resizeMode="contain"
//       />
//       <Text style={styles.text}>No notification yet</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 18,
//   },
//   image: {
//     width: 120,
//     height: 120,
//     marginBottom: 20,
//     tintColor: '#395886',
//   },
//   text: {
//     fontSize: 20,
//     color: '#333',
//     fontWeight: '600',
//   },
// });


//accessibility function 
// File: app/(tabs)/reminder-no-notification.tsx

import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function ReminderNoNotification() {
  return (
    <View
      style={styles.container}
      accessible={true}
      accessibilityLabel="No notifications screen"
      accessibilityHint="This screen informs you that you currently have no notifications"
    >
      <Image
        source={require('../../assets/images/silent.png')}
        style={styles.image}
        resizeMode="contain"
        accessibilityLabel="Silent bell icon"
        accessibilityHint="Represents no new notifications"
      />
      <Text
        style={styles.text}
        accessibilityRole="text"
        accessibilityLabel="No notification yet"
      >
        No notification yet
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
  },
  image: {
    width: 120,
    height: 120,
    marginBottom: 20,
    tintColor: '#395886',
  },
  text: {
    fontSize: 20,
    color: '#333',
    fontWeight: '600',
  },
});
