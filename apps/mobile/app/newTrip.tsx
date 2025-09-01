// apps/mobile/app/run-trip.tsx
import { View, Text, Button, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";

type Item = { id: string; nom: string; checked: boolean; qty: number };

export default function RunTrip() {
  const router = useRouter();

  // Exemple d’items temporaires (remplacés plus tard par ta base locale)
  const [items, setItems] = useState<Item[]>([
    { id: "1", nom: "Lait", checked: false, qty: 2 },
    { id: "2", nom: "Pain", checked: false, qty: 1 },
    { id: "3", nom: "Yaourts nature", checked: true, qty: 8 },
  ]);

  const toggle = (id: string) =>
    setItems((list) =>
      list.map((it) => (it.id === id ? { ...it, checked: !it.checked } : it))
    );

  const restants = items.filter((i) => !i.checked).length;

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "600" }}>Courses en cours</Text>
      <Text>{restants} article{restants > 1 ? "s" : ""} restant{restants > 1 ? "s" : ""}</Text>

      <View style={{ gap: 8 }}>
        {items.map((it) => (
          <Pressable
            key={it.id}
            onPress={() => toggle(it.id)}
            style={{
              padding: 14,
              borderWidth: 1,
              borderColor: "#ddd",
              borderRadius: 10,
              backgroundColor: it.checked ? "#f1f5f9" : "white",
            }}
          >
            <Text
              style={{
                fontSize: 18,
                textDecorationLine: it.checked ? "line-through" : "none",
                opacity: it.checked ? 0.6 : 1,
              }}
            >
              {it.nom}  ·  x{it.qty}
            </Text>
          </Pressable>
        ))}
      </View>

      <Button title="Terminer" onPress={() => router.back()} />
    </View>
  );
}