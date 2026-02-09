import { Text, useWindowDimensions } from "react-native";

export default function Title({ children }) {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <Text style={{ fontSize: isMobile ? 22 : 28 , fontWeight: "bold", marginBottom: 16}}>
      {children}
    </Text>
  );
}
