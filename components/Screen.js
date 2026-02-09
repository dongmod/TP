import { StyleSheet, useWindowDimensions, View } from "react-native";
import { useTheme } from "../services/ThemeContext";

export default function Screen({ children }) {
  const { mode } = useTheme();
  const { width } = useWindowDimensions();

  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;
  const isDesktop = width >= 1024;

  return (
    <View
      style={[
        styles.page,
        { backgroundColor: mode === "light" ? "#f3eaea" : "#121212" },
      ]}
    >
      <View
        style={[
          styles.container,
          isMobile && styles.mobile,
          isTablet && styles.tablet,
          isDesktop && styles.desktop,
        ]}
      >
        {children}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  page: {
    flex: 1,
    width: "100%",          // 🔥 indispensable sur web
    alignItems: "center",   // centre le container
  },

  container: {
    width: "100%",
    padding: 20,
    alignItems: "stretch", // empêche le texte vertical
  },

  mobile: {
    maxWidth: 700,
  },
  tablet: {
    maxWidth: 1000,
  },
  desktop: {
    maxWidth: 1400,
  },
  container: {
  width: "100%",
  paddingHorizontal: 16,
  paddingVertical: 24,
},
tablet: {
  maxWidth: 1000,
  paddingHorizontal: 32,
},
desktop: {
  maxWidth: 1400,
  paddingHorizontal: 48,
},

});
