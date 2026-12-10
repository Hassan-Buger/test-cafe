import { Pressable, StyleSheet, Text, View } from "react-native";

export default function MenuCard({ name, price, details, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.row}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.price}>Rs. {price}</Text>
      </View>
      <Text style={styles.details}>{details || "No details yet"}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e6dcd0",
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: {
    flex: 1,
    marginRight: 8,
    fontSize: 17,
    fontWeight: "600",
    color: "#33221c",
  },
  price: {
    fontSize: 15,
    fontWeight: "600",
    color: "#7a3e1d",
  },
  details: {
    fontSize: 13,
    color: "#776b63",
    marginTop: 4,
  },
});
