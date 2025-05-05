import React from "react";
import { View, Text, Image, StyleSheet, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Color from "../../config/color";

const OrderStatusScreen = () => {
  const navigation = useNavigation<any>();

  const handlePress = () => {
    navigation.navigate("AvailCanteen");
  };

  return (
    <Pressable style={styles.container} onPress={handlePress}>
      <Image
        source={require("../../assets/Logo/Logo.png")}
        style={styles.icon}
      />
      <Text style={styles.statusText}>Your food is on process</Text>
      <Text style={styles.subText}>Food is ready to be pick up</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  statusText: {
    fontSize: 18,
    fontWeight: "bold",
    color: Color.white,
  },
  subText: {
    fontSize: 14,
    color: Color.white,
  },
});

export default OrderStatusScreen;
