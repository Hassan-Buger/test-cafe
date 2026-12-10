import { Pressable, StyleSheet, Text } from "react-native";

export default function MenuCard({ name, price, details, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>Rs. {price}</Text>
      <Text style={styles.details}>{details || "No details yet"}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
  },
  price: {
    fontSize: 15,
    marginTop: 2,
  },
  details: {
    fontSize: 13,
    color: "#666",
    marginTop: 4,
  },
});
