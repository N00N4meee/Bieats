import * as React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useCart } from "../CartContext/CartContext";
import Color from "../../config/color";

const MenuItem = ({ item }) => {
  const navigation = useNavigation<any>();
  const { addToCart, getCartItemQuantity, updateCartItem } = useCart();
  const [quantity, setQuantity] = React.useState(0);

  React.useEffect(() => {
    const currentQuantity = getCartItemQuantity(item.id);
    setQuantity(currentQuantity);
  }, [getCartItemQuantity, item.id]);

  const handleAdd = () => {
    if (quantity === 0) {
      addToCart({ ...item, quantity: 1 });
      setQuantity(1);
    } else {
      const newQuantity = quantity + 1;
      setQuantity(newQuantity);
      updateCartItem(item.id, newQuantity);
    }
  };

  const handleDecrease = () => {
    if (quantity > 1) {
      const newQuantity = quantity - 1;
      setQuantity(newQuantity);
      updateCartItem(item.id, newQuantity);
    } else {
      setQuantity(0);
      updateCartItem(item.id, 0);
    }
  };

  return (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => navigation.navigate("MenuItemDetails", { item })}
    >
      <Image source={item.image} style={styles.image} />
      <Text style={styles.itemName}>{item.name}</Text>
      <Text style={styles.priceText}>Rp {item.price.toLocaleString()}</Text>

      {quantity === 0 ? (
        <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            onPress={handleDecrease}
            style={styles.quantityButton}
          >
            <Text style={styles.quantityText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.quantityNumber}>{quantity}</Text>
          <TouchableOpacity onPress={handleAdd} style={styles.quantityButton}>
            <Text style={styles.quantityText}>+</Text>
          </TouchableOpacity>
        </View>
      )}
    </TouchableOpacity>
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
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  quantityButton: {
    backgroundColor: Color.primary,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  quantityText: {
    color: Color.white,
    fontWeight: "bold",
    fontSize: 16,
  },
  quantityNumber: {
    marginHorizontal: 10,
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default MenuItem;
