import { useMemo } from "react";
import Screen from "../components/Screen";
import AppInput from "../components/AppInput";
import AppButton from "../components/AppButton";
import AppText from "../components/AppText";
import { Stack,router } from "expo-router";
import { useState, useEffect } from "react";
import { Pressable, Text } from "react-native";
import { validateZod } from "../features/authschema";
import { addSuggestion, getSuggestions } from "../services/suggestions.services";

const init = { name: "", email: "", text: "" };




export default function Form() {
const [list, setList] = useState([]);
const [loading, setLoading] = useState(false);


  const [values, setValues] = useState(init);
  
  const setField = (k, v) => setValues((p) => ({ ...p, [k]: v }));
  const [btnColor, setBtnColor] = useState("#6f4e37"); 
   /* ici Créer un state pour la couleur ca prendra cette couleur par defaut avant l'envoie */

  //contruire l'obje qui contient les messages d'erreurs
 const errors = useMemo(() => validateZod(values), [values]);
// is valide verifie si l'objet erreurs est vide
const isValid = Object.keys(errors).length === 0;


  useEffect(() => {
    (async () => {
      const suggestions = await getSuggestions();
      setList(suggestions);
    })();
  }, []);




  async function handleSend() {
       if (!isValid) return;
    
    //  Active le loading (affiche un spinner sur le bouton)
    setLoading(true);
    await addSuggestion(values);
    //const suggestions = await getSuggestions();
    //setList(suggestions);
    setBtnColor("#FF6347");
    alert(`Merci ${values.name}! Commentaire envoyé.`);
    console.log("Après ajout :", await getSuggestions());
    setValues(init);
  }
 
    // Supprimer une suggestion (optionnel)
  async function handleDelete(id) {
    const suggestions = await deleteSuggestion(id);
    setList(suggestions);
  }   


  return (
<>
     <Stack.Screen
        options={{ title: "vos suggestions " }}
      />
    <Screen>

            <Text style={{ fontWeight: "bold" }}>Ce formullaire permet de reccueillir les suggestions et commentaires. Puis les stocker dans une base de données Supabase.</Text>

      <AppInput
        label="Nom"
        placeholder="Nom"
        value={values.name}
        onChangeText={(v) => setField("name", v)}
      />

      <AppInput
        label="Email"
        placeholder="Email"
        value={values.email}
        onChangeText={(v) => setField("email", v)}
        inputProps={{
          // Options pour améliorer l'expérience mobile :
          keyboardType: "email-address", // Affiche un clavier optimisé pour email (@, .)
          autoCapitalize: "none", // Ne met pas de majuscule automatique
          autoCorrect: false, // Désactive la correction automatique
        }}
      />
        <AppInput
        label="Commentaires:"
        placeholder="commentaires"
        value={values.text}
        onChangeText={(v) => setField("text", v)}
      />
      {!isValid && (
        <AppText style={{ color: "red" }}>
          Nom et commentaires requis ,  email valide
        </AppText>
      )}

      <AppButton
        title="Envoyer"
        disabled={!isValid}
        color={btnColor} 
        onPress={handleSend}
        loading={loading} 
      />
    </Screen>
</>
   );
}
