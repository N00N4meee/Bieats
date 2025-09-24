import * as React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Color from "../../config/color";

type RootStackParamList = {
  Home: undefined;
  Menu: undefined;
  Checkout: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "Menu">;

type CartSummaryProps = {
  totalPrice: number;
  itemCount: number;
};

const CartSummary: React.FC<CartSummaryProps> = ({ totalPrice, itemCount }) => {
  const navigation = useNavigation<NavigationProp>();

  if (itemCount === 0) {
    return null;
  }

  return (
    <TouchableOpacity
      style={styles.cartContainer}
      onPress={() => navigation.navigate("Checkout")}
    >
      <View style={styles.cartContent}>
        <Image
          source={require("../../assets/Icon/Cart.png")}
          style={styles.cartIcon}
        />
        <Text style={styles.viewCartText}>
          Cart • {itemCount.toLocaleString()} Items
        </Text>
      </View>
      <Text style={styles.totalPriceText}>Rp {totalPrice.toLocaleString()}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cartContainer: {
    backgroundColor: Color.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 32, // tambahan untuk menghindari navigation bar
    borderRadius: 50,
    elevation: 5,
  },
  cartContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  cartIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
    tintColor: Color.white,
  },
  viewCartText: {
    color: Color.white,
    fontSize: 16,
    fontWeight: "bold",
  },
  totalPriceText: {
    color: Color.white,
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default CartSummary;
