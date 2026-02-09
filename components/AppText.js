import { Text } from "react-native";

export default function AppText({ children, style }) {
  return (
    <Text style={[{ fontSize: 16, marginBottom: 8 }, style]}>
      {children}
    </Text>
  );
}
