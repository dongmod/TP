import { useRouter,Stack } from "expo-router";
import Screen from "../components/Screen";
import AppText from "../components/AppText";
import AppButton from "../components/AppButton";
import { ImageBackground } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
  <>

                  {/* mettre des crochets pour pouvoir ajouter un commentaires */}
                  <Stack.Screen
                    options={{ title: "Café Live "}}
                  />
                <Screen  style={{ backgroundColor: "transparent" }}>
                  <AppText>
                    Ici nous avons trois boutons de navigation vers les différentes fonctionnalités de l'application.

                  </AppText>
                  <AppText>
                    1. Voir la liste des cafés disponibles.
                  </AppText>
                  <AppText>
                    2. Accéder au formulaire se creer un compte.
                  </AppText>
                  <AppText>
                    3. Soumettre des suggestions ou des commentaires via le formulaire de suggestions.  
                  </AppText>
                  <AppButton
                    title="Voir les cafés"
                    onPress={() => router.push("/items")}
                  />

                  <AppButton
                    title="suggestions"
                    onPress={() => router.push("/suggest")}
                  />
                </Screen>
                

  </>
);
}

