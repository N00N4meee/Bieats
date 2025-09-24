import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { CartItem } from "../../data/CartContext";

const HistoryItemDetail = ({ item }: { item: CartItem }) => {
  return (
    <View style={styles.itemRow}>
      
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.detail}>
          {item.quantity}x Rp{item.price.toLocaleString()}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  image: {
    width: 40,
    height: 40,
    borderRadius: 6,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontWeight: "500",
  },
  detail: {
    fontSize: 12,
    color: "#6B7280",
  },
});

export default HistoryItemDetail;
