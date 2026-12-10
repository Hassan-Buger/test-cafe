import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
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
    <SafeAreaView style={styles.screen}>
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
          <View style={styles.summaryRow}>
            <Text style={styles.footerText}>Items: {count}</Text>
            <Text style={styles.footerText}>Total: Rs. {total}</Text>
          </View>
          <Pressable style={styles.clearButton} onPress={handleClear}>
            <Text style={styles.clearButtonText}>Clear Order</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#faf7f2",
  },
  container: {
    flex: 1,
    width: "100%",
    maxWidth: 520,
    alignSelf: "center",
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#33221c",
    marginBottom: 4,
  },
  countText: {
    fontSize: 14,
    color: "#776b63",
    marginBottom: 14,
  },
  list: {
    flex: 1,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    color: "#776b63",
  },
  footer: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e6dcd0",
    borderRadius: 10,
    padding: 14,
    marginTop: 8,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  footerText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#33221c",
  },
  clearButton: {
    backgroundColor: "#7a3e1d",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  clearButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
