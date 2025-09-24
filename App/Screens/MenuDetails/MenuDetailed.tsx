import * as React from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import MenuHeader from "./MenuHeader";
import MenuItemDetails from "./MenuItemDetails";
import Color from "../../config/color";

const MenuDetailed = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.innerContainer}>
        <MenuHeader />
        <MenuItemDetails />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Color.background, },
  innerContainer: { padding: 16 },
});

export default MenuDetailed;
