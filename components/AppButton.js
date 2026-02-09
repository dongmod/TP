import { Pressable, Text } from "react-native";

export default function AppButton({ title, onPress, color = "#5c4535",disabled }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={{
        padding: 14,
        backgroundColor: disabled ? "#473535" : color,
        marginVertical: 8,
        borderRadius: 8
      }}
    >
      <Text style={{ color: "white", textAlign: "center" }}>
        {title}
      </Text>
    </Pressable>
  );
}
