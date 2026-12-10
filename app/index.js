import { FlatList, StyleSheet, Text, View } from "react-native";

const menu = [
  { id: "1", name: "Cappuccino", price: 180, details: "Espresso with steamed milk" },
  { id: "2", name: "Chicken Sandwich", price: 350 },
  { id: "3", name: "Veg Burger", price: 220, details: "Crispy patty with fresh salad" },
  { id: "4", name: "Fresh Juice", price: 150 },
  { id: "5", name: "Chocolate Muffin", price: 120, details: "Baked daily in-house" },
];

export default function MenuScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Brew Cafe</Text>
      <Text style={styles.countText}>{menu.length} items on the menu</Text>

      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text>
              {item.name} - Rs. {item.price}
            </Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No items found</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  countText: {
    fontSize: 14,
    color: "#555",
    marginBottom: 12,
  },
  row: {
    paddingVertical: 10,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    color: "#777",
  },
});
