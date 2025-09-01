import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack initialRouteName="index">
      <Stack.Screen name="index" options={{ title: "Accueil" }} />
      <Stack.Screen name="defaultList" options={{ title: "Liste par défaut" }} />
      <Stack.Screen name="newTrip" options={{ title: "Nouvelle course" }} />
      <Stack.Screen name="runTrip" options={{ title: "Courses en cours" }} />
    </Stack>
  );
}