import * as React from "react";
import { View, Text, StyleSheet, Platform, StatusBar } from "react-native";
import Color from "../../config/color";

const MenuHeader = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bubur Ayam Pak Yono</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { margin: 32 },
  title: { fontSize: 20, fontWeight: "bold", color: "#1F2937" },
});

export default MenuHeader;
