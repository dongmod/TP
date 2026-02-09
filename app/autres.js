import { FlatList, Pressable } from "react-native";
import { useRouter } from "expo-router";
import Screen from "../components/Screen";
import Title from "../components/Title";
import AppText from "../components/AppText";
import { items } from "../features/items/items.data";

export default function ItemsList() {
  const router = useRouter();

  return (
    <Screen>
      <Title>autres menus</Title>

      <FlatList
        data={items}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push(`/items/${item.id}`)}
            style={{
              padding: 16,
              marginBottom: 10,
              backgroundColor: "#eee",
              borderRadius: 8
            }}
          >
            <AppText>{item.name}</AppText>
            <AppText>{item.price}</AppText>
          </Pressable>
        )}
      />

    </Screen>
  );
}
