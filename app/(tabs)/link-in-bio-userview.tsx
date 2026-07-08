// import { useLocalSearchParams } from 'expo-router';
// import React from 'react';
// import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// export default function LinkInBioUserView() {
//   const { img, msg, vib, time, catalog, offer } = useLocalSearchParams();

//   const openURL = (url?: string | string[]) => {
//     if (typeof url === 'string') Linking.openURL(url);
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>Link in Bio</Text>

//       <Image
//         source={img ? { uri: img as string } : { uri: 'https://via.placeholder.com/100' }}
//         style={styles.avatar}
//       />

//       <View style={styles.rowIcons}>
//         {msg && (
//           <TouchableOpacity onPress={() => openURL(msg)}>
//             <Image source={require('../../assets/images/messenger.png')} style={styles.icon} />
//           </TouchableOpacity>
//         )}
//         {vib && (
//           <TouchableOpacity onPress={() => openURL(vib)}>
//             <Image source={require('../../assets/images/telegram.png')} style={styles.icon} />
//           </TouchableOpacity>
//         )}
//       </View>

//       {time && <Text style={styles.time}>{time}</Text>}
//       {offer && <Text style={styles.time}>🔥 {offer}</Text>}

//       {catalog && (
//         <TouchableOpacity style={styles.button} onPress={() => openURL(catalog)}>
//           <Text style={styles.buttonText}>View Catalog</Text>
//         </TouchableOpacity>
//       )}
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: '#dbe5f1',
//     alignItems: 'center',
//     // paddingVertical: 40,
//     // paddingHorizontal: 20,
//     padding: 18
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#395886',
//     marginBottom: 10,
//   },
//   avatar: {
//     width: 100,
//     height: 100,
//     borderRadius: 60,
//     marginBottom: 10,
//   },
//   rowIcons: {
//     flexDirection: 'row',
//     gap: 20,
//     marginVertical: 10,
//   },
//   icon: {
//     width: 40,
//     height: 40,
//     resizeMode: 'contain',
//   },
//   time: {
//     color: '#395886',
//     fontSize: 14,
//     marginBottom: 10,
//   },
//   button: {
//     backgroundColor: '#3b558f',
//     paddingVertical: 12,
//     paddingHorizontal: 30,
//     borderRadius: 10,
//     marginVertical: 8,
//     width: '100%',
//     alignItems: 'center',
//   },
//   buttonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: '600',
//   },
// });


// accessibility function
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function LinkInBioUserView() {
  const { img, msg, vib, time, catalog, offer } = useLocalSearchParams();

  const openURL = (url?: string | string[]) => {
    if (typeof url === 'string') Linking.openURL(url);
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      accessible={true}
      accessibilityLabel="Link in Bio user profile"
      accessibilityHint="Explore profile picture, contact options, catalog, and offers"
    >
      <Text
        style={styles.title}
        accessibilityRole="header"
        accessibilityLabel="Link in Bio"
      >
        Link in Bio
      </Text>

      <Image
        source={img ? { uri: img as string } : { uri: 'https://via.placeholder.com/100' }}
        style={styles.avatar}
        accessibilityLabel="Profile picture"
      />

      <View style={styles.rowIcons}>
        {msg && (
          <TouchableOpacity
            onPress={() => openURL(msg)}
            accessibilityRole="button"
            accessibilityLabel="Open Messenger link"
            accessibilityHint="Double tap to open Messenger"
          >
            <Image source={require('../../assets/images/messenger.png')} style={styles.icon} />
          </TouchableOpacity>
        )}
        {vib && (
          <TouchableOpacity
            onPress={() => openURL(vib)}
            accessibilityRole="button"
            accessibilityLabel="Open Telegram link"
            accessibilityHint="Double tap to open Telegram"
          >
            <Image source={require('../../assets/images/telegram.png')} style={styles.icon} />
          </TouchableOpacity>
        )}
      </View>

      {time && (
        <Text
          style={styles.time}
          accessibilityRole="text"
          accessibilityLabel={`Available time: ${time}`}
        >
          {time}
        </Text>
      )}
      {offer && (
        <Text
          style={styles.time}
          accessibilityRole="text"
          accessibilityLabel={`Special offer: ${offer}`}
        >
          🔥 {offer}
        </Text>
      )}

      {catalog && (
        <TouchableOpacity
          style={styles.button}
          onPress={() => openURL(catalog)}
          accessibilityRole="button"
          accessibilityLabel="View catalog"
          accessibilityHint="Double tap to open the product catalog"
        >
          <Text style={styles.buttonText}>View Catalog</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#dbe5f1',
    alignItems: 'center',
    padding: 18,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#395886',
    marginBottom: 10,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 60,
    marginBottom: 10,
  },
  rowIcons: {
    flexDirection: 'row',
    gap: 20,
    marginVertical: 10,
  },
  icon: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  time: {
    color: '#395886',
    fontSize: 14,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#3b558f',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginVertical: 8,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
