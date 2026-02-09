import { TextInput } from "react-native";

export default function AppInput(props) {
  return (
    <TextInput
      {...props}
      style={{
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 12,
        borderRadius: 8,
        marginBottom: 12
      }}
    />
  );
}
