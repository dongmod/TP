import { FlatList, Pressable,Image,View,TextInput ,Text } from "react-native";
import { useRouter,Stack } from "expo-router";
import Screen from "../../components/Screen";
import Title from "../../components/Title";
import AppText from "../../components/AppText";
import { items } from "../../features/items/items.data";
import { useState } from "react";

import AppButton from "../../components/AppButton";
import { getCafes } from "../../services/cafe.service";

export default function ItemsList() {
  const router = useRouter();
  
  const [search, setSearch] = useState('');
    // Utilisation de fonction de recherche dans  service
let items;
//si contient on filtre sinon on renvoie tout
if (search) {
  items = getCafes({ name: search });
} else {
  items = getCafes();
}

  return (
<>
      {/* mettre des crochets pour pouvoir ajouter un commentaires */}
      <Stack.Screen
        options={{ title: "Nos Cafés" }}
      />
    <Screen>
<Text style={{ fontWeight: "bold" }}>Ici vous pouvez voir la liste des cafés, rechercher par nom ou pays d'origine. exemple: France ou par nom comme Espresso. Cappuccino est un est d'item invalide
</Text>
<TextInput
  placeholder="Filtrer par le nom ou pays d'origine"
  value={search}
  onChangeText={setSearch}
  style={{
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  }}
/>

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
              borderRadius: 8,
            }}
          >
            

  

    <AppText>{item.name}</AppText>
    <AppText>{item.price}</AppText>
 
          </Pressable>
        )}
      />

            <AppButton
              title="Autres"
              onPress={() => router.push("../autres")}
            />

    </Screen>
</>);
}
