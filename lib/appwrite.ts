import { Client, Databases, ID, Storage } from 'react-native-appwrite';

export const client = new Client()
  .setEndpoint('https://nyc.cloud.appwrite.io/v1') // Required
  .setProject('6884c874000b286cad71') // Required
  .setPlatform('com.hello.climbio'); // Optional, but recommended

export const databases = new Databases(client);
export const storage = new Storage(client); // 👈 Add this
export { ID };

