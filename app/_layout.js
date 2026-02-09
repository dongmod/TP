import { useColorScheme } from "react-native";
import { darkTheme, lightTheme } from "../services/theme";
import { ThemeProvider } from "../services/ThemeContext";

import Screen from "../components/Screen";
import { Stack } from "expo-router";

export default function Layout() {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? darkTheme : lightTheme;

  return (
     <ThemeProvider>

          <Stack
          />
       
     </ThemeProvider>
);
} 