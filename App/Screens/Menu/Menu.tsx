import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Platform,
  StatusBar,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import MenuItem from "./MenuItem";
import CartSummary from "./CartSummary";
import { useCart } from "../CartContext/CartContext";
import { useMenu } from "../MenuContext/MenuContext";
import Color from "../../config/color";

const Menu = () => {
  const navigation = useNavigation();
  const { getTotalPrice, getTotalItems } = useCart();
  const { menuItems } = useMenu();
  const [totalPrice, setTotalPrice] = React.useState(0);
  const [itemCount, setItemCount] = React.useState(0);

  React.useEffect(() => {
    setTotalPrice(getTotalPrice());
    setItemCount(getTotalItems());
  }, [getTotalPrice, getTotalItems]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Bubur Ayam Pak Yono</Text>
      </View>

      <ScrollView contentContainerStyle={styles.menuContainer}>
        {menuItems.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </ScrollView>

      <CartSummary totalPrice={totalPrice} itemCount={itemCount} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  header: {
    paddingTop:
      Platform.OS === "android" ? (StatusBar.currentHeight ?? 0) + 20 : 40,
    backgroundColor: Color.primary,
    paddingBottom: 20,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  backButton: {
    position: "absolute",
    left: 10,
    top: Platform.OS === "android" ? (StatusBar.currentHeight ?? 0) + 10 : 10,
    padding: 10,
    zIndex: 1,
  },
  headerText: {
    color: Color.white,
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
  menuContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
    paddingBottom: 80,
  },
});

export default Menu;
