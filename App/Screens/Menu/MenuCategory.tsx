import * as React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import Color from "../../config/color";

type MenuItemProps = {
  item: {
    id: number;
    name: string;
    price: number;
    stock: number;
    image: any;
  };
};

const MenuItem: React.FC<MenuItemProps> = ({ item }) => {
  return (
    <View style={styles.itemContainer}>
      <Image source={item.image} style={styles.image} />
      <Text style={styles.itemName}>{item.name}</Text>
      <Text style={styles.stockText}>Stock: {item.stock}</Text>
      <Text style={styles.priceText}>Rp {item.price.toLocaleString()}</Text>
      <TouchableOpacity style={styles.addButton}>
        <Text style={styles.addButtonText}>Add</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    backgroundColor: Color.white,
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    margin: 10,
    width: 150,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 10,
  },
  itemName: {
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 5,
  },
  stockText: {
    fontSize: 12,
    color: Color.abu,
  },
  priceText: {
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 5,
  },
  addButton: {
    backgroundColor: Color.primary,
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginTop: 10,
  },
  addButtonText: {
    color: Color.white,
    fontWeight: "bold",
  },
});

export default MenuItem;
