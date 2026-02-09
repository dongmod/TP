import { useState } from "react";
import { Text } from "react-native";
import { router } from "expo-router";
import Screen from "../components/Screen";
import Title from "../components/Title";
import AppInput from "../components/AppInput";
import AppButton from "../components/AppButton";
import AppText from "../components/AppText";

import { schema } from "../features/zodlogin";
import { supabase } from "../services/supabaseClient";
export default function Signup() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    const cleanEmail = email.trim();
    const cleanPass = pass.trim();
    const cleanConfirm = confirm.trim();

    // Vérification confirmation
    if (cleanPass !== cleanConfirm) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    // Validation Zod
    const result = schema.safeParse({
      email: cleanEmail,
      pass: cleanPass,
    });

    if (!result.success) {
      const msg =
        result.error?.issues?.[0]?.message ||
        "Merci de vérifier vos informations.";
      setError(msg);
      return;
    }

    setError("");
    setLoading(true);

    try {
      const { error } = await supabase.auth.signUp({
        email: cleanEmail,
        password: cleanPass,
      });

      if (error) throw error;

      alert("Compte créé ! Vérifie ton email pour confirmer.");
      router.push("/index2");
    } catch (err) {
      setError(err.message || "Erreur lors de la création du compte");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <Title>Créer un compte</Title>

      <Text style={{ fontWeight: "bold" }}>
        Inscription au programme de fidélité
      </Text>

      <AppInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <AppInput
        placeholder="Mot de passe"
        value={pass}
        onChangeText={setPass}
        secureTextEntry
      />

      <AppInput
        placeholder="Confirmation de Mot de passe"
        value={confirm}
        onChangeText={setConfirm}
        secureTextEntry
      />

      {error && <AppText style={{ color: "red" }}>{error}</AppText>}

      <AppButton title="Valider" onPress={handleSignup} />
    </Screen>
  );
}