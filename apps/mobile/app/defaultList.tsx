// app/default-list.tsx
import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function DefaultList() {
  const router = useRouter();
  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 20 }}>Liste par défaut</Text>
      <Text>Votre liste est vide</Text>
      <Button title="Démarrer les courses" onPress={() => router.push("/newTrip")} />
    </View>
  );
}