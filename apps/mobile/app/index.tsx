import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", gap: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: "600" }}>Bienvenue sur List&Go</Text>
      <Text>Votre application de liste de courses partagée</Text>

      <Button title="Voir la liste par défaut" onPress={() => router.push("/defaultList")} />
      <Button title="Démarrer une nouvelle course" onPress={() => router.push("/newTrip")} />
    </View>
  );
}