import { useLocalSearchParams, useRouter,Stack } from "expo-router";
import {Text } from "react-native";

import Screen from "../../components/Screen";
import Title from "../../components/Title";
import AppText from "../../components/AppText";
import AppButton from "../../components/AppButton";
import { getItemById } from "../../features/items/items.logic";
import { Image } from "react-native";
import { useState, useEffect } from "react";

export default function ItemDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const item = getItemById(id);

  if (!item) {
    return (
      <Screen>
        <Title>Item introuvable</Title>
        <AppButton title="Retour" onPress={() => router.back()} />
      </Screen>
    );
  }

  const [count, setCount] = useState(0);
    // useEffect pour logger chaque changement
  useEffect(() => {
    console.log("Cafés ajoutés :", count);
  }, [count]);

  return (

 <>
      {/* mettre des crochets pour pouvoir ajouter un commentaires */}
      <Stack.Screen
        options={{ title: item.name }}
      />
    <Screen>
      <Text style={{ fontWeight: "bold" }}>Ici vous pouvez voir les détails du café sélectionné , ajouter ou retirer des cafés à votre commande.
      </Text>

  <Image
    source={item.image}
    style={{
      width: 300,
      height: 300,
      marginRight: 12,
      borderRadius: 10
    }}
  />

      <Title>{item.name}</Title>
      <AppText>Prix : {item.price}</AppText>
      <AppText>Origine : {item.origin}</AppText>
      <AppText>{item.description}</AppText>
      <AppText>Taille: {item.size}</AppText>
<AppText>Caféine: {item.caffeine}</AppText>
<AppText>Lait: {item.milk ? "Oui" : "Non"}</AppText>
      
      <AppText>Total: {count} </AppText>
      <AppButton title="Ajouter un café" onPress={() => setCount(count + 1)} />
   <AppButton title="Retiré un café" onPress={() => setCount(count - 1)} />
  
    </Screen>
</>);
}
