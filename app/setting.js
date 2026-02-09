import { Text, View } from "react-native";
import { Stack } from "expo-router";
import AppButton from "../components/AppButton";
import { useTheme } from "../services/ThemeContext";
import Screen from "../components/Screen";
import { router } from "expo-router";

export default function Settings() {
  const { mode, toggleTheme } = useTheme();

  return (
    <Screen>
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 20, marginBottom: 20 }}>
          Mode actuel : {mode === "light" ? "Jour" : "Nuit"}
        </Text>

        <AppButton
          title="Changer le mode"
          onPress={toggleTheme}
        />
                          <AppButton
                            title="Retour"
                            onPress={() => router.push("/")}
                          />
      </View>
    </Screen>
  );
}