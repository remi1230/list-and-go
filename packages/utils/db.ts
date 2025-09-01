// packages/utils/db.ts
import { Platform } from "react-native";
import PouchDBCore from "pouchdb-browser";
import PouchIDB from "pouchdb-adapter-idb";
// @ts-ignore types souvent manquants sur l’adapter asyncstorage
import PouchAsyncStorageAdapter from "pouchdb-adapter-asyncstorage";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Choix de l’adapter selon la plateforme
if (Platform.OS === "web") {
  PouchDBCore.plugin(PouchIDB);
} else {
  // Expo mobile
  PouchDBCore.plugin(PouchAsyncStorageAdapter(AsyncStorage));
}

export const db = new PouchDBCore(
  "listandgo",
  Platform.OS === "web" ? { adapter: "idb" } : { adapter: "asyncstorage" }
);

// Helpers d’ID (préfixes pour requêtes rapides via allDocs)
export const ids = {
  user: (uid: string) => `user:${uid}`,
  product: (ean: string) => `product:${ean}`,
  defaultItem: (uuid: string) => `defaultItem:${uuid}`,
  trip: (tripId: string) => `trip:${tripId}`,
  tripItem: (tripId: string, uuid: string) => `tripItem:${tripId}:${uuid}`,
};

// Générateur simple
export const uid = () =>
  Math.random().toString(36).slice(2) + Date.now().toString(36);
