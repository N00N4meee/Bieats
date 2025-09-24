import React from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  SafeAreaView, // ditambahkan
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import MenuItem from "./MenuItem";
import CartSummary from "./CartSummary";
import { useCart } from "../../data/CartContext";
import { useMenu } from "../../data/MenuContext";
import Color from "../../config/color";
import Header from "../HeadbarNavbar/Headbar";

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
    <SafeAreaView style={styles.container}>
      <Header
        title="Bubur Ayam Pak Yono"
        showBackButton
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.menuContainer}>
        {menuItems.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </ScrollView>

      <CartSummary totalPrice={totalPrice} itemCount={itemCount} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.background,
  },
  menuContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
    paddingBottom: 80,
  },
});

export default Menu;
