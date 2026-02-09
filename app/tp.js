import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { Link } from 'expo-router';

import { useRouter,Stack } from "expo-router";
import Screen from "../components/Screen";
import AppText from "../components/AppText";
import AppButton from "../components/AppButton";
import { ImageBackground } from "react-native";

export default function Home() {
const router = useRouter();
  return (
  <>
    <Stack.Screen options={{ title: "TP1" }} />

    <Screen style={{ backgroundColor: "transparent" }}>
      <AppText>
        <Text style={{ fontWeight: "bold", fontSize:20}}>Dans ce TP1, nous mettons en pratique les notions suivantes :</Text>
     </AppText>

            <AppText><Text style={{ fontWeight: "bold" }}>Flexbox :</Text> mise en page, alignements, marges/padding, responsive.</AppText>
            <AppText><Text style={{ fontWeight: "bold" }}>State :</Text> champs contrôlés, interactions simples (boutons, toggle).</AppText>
            <AppText><Text style={{ fontWeight: "bold" }}>Formulaire :</Text> validation simple + bouton désactivé si invalide.</AppText>
            <AppText><Text style={{ fontWeight: "bold" }}>Liste :</Text> affichage d’une liste (FlatList) + navigation vers un écran détail.</AppText>
            <AppText><Text style={{ fontWeight: "bold" }}>Structure :</Text> composants UI réutilisables + organisation propre du projet.</AppText>

            <AppText><Text style={{ fontWeight: "bold", fontSize:18}}>Cliquez sur le bouton ci-dessous.</Text></AppText>

        <Link href="/index2" asChild>
        <AppButton title="Accueil" />
        </Link>
    
    </Screen>
  </>
);
}



