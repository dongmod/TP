/*



//import { suggestions } from "../features/suggestions.data";
import AsyncStorage from "@react-native-async-storage/async-storage";
const SUGGESTIONS_KEY = "suggestions_list";



export async function addSuggestion({ name,email,text }) {
  const newSuggestion = {
    id: Date.now().toString(),
    name,email,text
  };

  const current = await getSuggestions(); // récupérer existants
  current.push(newSuggestion);

  await AsyncStorage.setItem(SUGGESTIONS_KEY, JSON.stringify(current));

  return newSuggestion;
}

// Récupérer toutes les suggestions
export async function getSuggestions() {
  const json = await AsyncStorage.getItem(SUGGESTIONS_KEY);
  return json ? JSON.parse(json) : [];
}
  // Supprimer une suggestion par id (optionnel)
export async function deleteSuggestion(id) {
  const current = await getSuggestions();
  const filtered = current.filter(item => item.id !== id);
  await AsyncStorage.setItem(SUGGESTIONS_KEY, JSON.stringify(filtered));
  return filtered;
}
*/






///// la premier version garde les donnees dans la memoire
import { lightTheme, darkTheme } from "../services/theme";

import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  "https://vyobrmlcrjhcgbbezyne.supabase.co",
  "sb_publishable_BlEIT5vPx4_ugF1a_V0GCA_LyhG0sx7"
);

export async function addSuggestion({ name, email, text }) {
  const { data, error } = await supabase
    .from("suggestions")
    .insert([{ name, email, text }]);

  if (error) throw error;
  return data;
}

export async function getSuggestions() {
  const { data, error } = await supabase
    .from("suggestions")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}
