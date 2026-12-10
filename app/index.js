import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import MenuCard from "../components/MenuCard";

const menu = [
  { id: "1", name: "Cappuccino", price: 180, details: "Espresso with steamed milk" },
  { id: "2", name: "Chicken Sandwich", price: 350 },
  { id: "3", name: "Veg Burger", price: 220, details: "Crispy patty with fresh salad" },
  { id: "4", name: "Fresh Juice", price: 150 },
  { id: "5", name: "Chocolate Muffin", price: 120, details: "Baked daily in-house" },
];

export default function MenuScreen() {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  function handleAddItem(price) {
    setCount((c) => c + 1);
    setTotal((t) => t + price);
  }

  function handleClear() {
    setCount(0);
    setTotal(0);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Brew Cafe</Text>
      <Text style={styles.countText}>{menu.length} items on the menu</Text>

      <FlatList
        style={styles.list}
        data={menu}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAddItem(item.price)}
          />
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No items found</Text>}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Items: {count}</Text>
        <Text style={styles.footerText}>Total: Rs. {total}</Text>
        <Pressable style={styles.clearButton} onPress={handleClear}>
          <Text style={styles.clearButtonText}>Clear Order</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 16,
    paddingBottom: 24,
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
  list: {
    flex: 1,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    color: "#777",
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingTop: 12,
  },
  footerText: {
    fontSize: 16,
    marginBottom: 4,
  },
  clearButton: {
    marginTop: 8,
    backgroundColor: "#8B4513",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  clearButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
