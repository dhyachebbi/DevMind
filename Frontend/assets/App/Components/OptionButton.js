import { TouchableOpacity, Text, StyleSheet, View } from "react-native";

export default function OptionButton({ icon, label, onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <View style={styles.iconContainer}>{icon}</View>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    borderRadius: 12,
    backgroundColor: "#1E1E1E",
    marginBottom: 14,
  },
  iconContainer: {
    marginRight: 12,
  },
  label: {
    color: "#fff",
    fontSize: 17,
  },
});
