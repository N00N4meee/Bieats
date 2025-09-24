import * as React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  TextInput,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import IngredientItem from "./IngredientItem";
import { useCart } from "../../data/CartContext";
import Color from "../../config/color";
import Header from "../HeadbarNavbar/Headbar";

const MenuItemDetails = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { addToCart, updateCartItem, updateCartItemNote, setCartItemNote, getCartItemQuantity, cart } = useCart();
  const { item } = route.params;

  const [quantity, setQuantity] = React.useState(0);
  const [note, setNote] = React.useState("");

  React.useEffect(() => {
    setQuantity(getCartItemQuantity(item.id));
    const existingItem = cart.find((i) => i.id === item.id);
    if (existingItem?.note) {
      setNote(existingItem.note);
    }
  }, [getCartItemQuantity, cart, item.id]);

  const handleAddToCart = () => {
    const currentQty = getCartItemQuantity(item.id);

    if (currentQty >= item.stock) {
      Alert.alert("Stok tidak mencukupi", "Jumlah tidak boleh melebihi stok.");
      return;
    }

    const newQuantity = currentQty + 1;

    if (currentQty === 0) {
      addToCart({ ...item, quantity: 1, note });
      setQuantity(1);
    } else {
      updateCartItem(item.id, newQuantity);
      updateCartItemNote(item.id, note);
      setQuantity(newQuantity);
    }
  };

  const isOutOfStock = item.stock === 0;
  const isMaxQuantityReached = quantity >= item.stock;

  return (
    <View style={styles.container}>
      <Header
        title={item.name}
        showBackButton
        onBackPress={() => navigation.goBack()}
      />

      <View style={styles.imageContainer}>
        <Image source={item.image} style={styles.image} resizeMode="cover" />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.stock}>Stock: {item.stock - quantity}</Text>
        <Text style={styles.price}>Rp {item.price.toLocaleString()}</Text>

        <Text style={styles.subtitle}>Catatan:</Text>
        <TextInput
          style={styles.input}
          placeholder="Contoh: Tidak pakai sambal"
          value={note}
          onChangeText={(text) => {
            setNote(text);
            setCartItemNote(item.id, text); // ✅ disimpan bahkan sebelum item ditambahkan
          }}
        />

        <Text style={styles.subtitle}>Bahan yang digunakan:</Text>
        <View style={styles.ingredientsContainer}>
          {["Telur", "Kacang tanah", "Ayam", "Daun bawang"].map(
            (ingredient, index) => (
              <IngredientItem key={index} name={ingredient} />
            )
          )}
        </View>
      </View>

      {quantity === 0 ? (
        <TouchableOpacity
          style={[styles.button, isOutOfStock && styles.buttonDisabled]}
          onPress={handleAddToCart}
          disabled={isOutOfStock}
        >
          <Text style={styles.buttonText}>
            {isOutOfStock ? "Stok Habis" : "Add"}
          </Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            style={[styles.button, isMaxQuantityReached && styles.buttonDisabled]}
            onPress={handleAddToCart}
            disabled={isMaxQuantityReached}
          >
            <Text style={styles.buttonText}>
              {isMaxQuantityReached ? "Stok Habis" : "+ Tambah"}
            </Text>
          </TouchableOpacity>
          <Text style={styles.quantityText}>Jumlah: {quantity}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Color.white },
  imageContainer: {
    alignItems: "center",
    marginVertical: 10,
  },
  image: {
    width: 300,
    height: 200,
    borderRadius: 10,
  },
  content: {
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 5,
  },
  stock: {
    color: "gray",
    marginBottom: 5,
  },
  price: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    paddingTop: 20,
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  ingredientsContainer: {
    marginBottom: 20,
  },
  button: {
    backgroundColor: Color.primary,
    padding: 12,
    borderRadius: 25,
    alignItems: "center",
    marginHorizontal: 16,
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
  },
  buttonText: {
    color: Color.white,
    fontSize: 18,
    fontWeight: "bold",
  },
  quantityContainer: {
    flexDirection: "column",
    marginBottom: 20,
  },
  quantityText: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
    textAlign: "center"
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
});

export default MenuItemDetails;
