import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Color from "../../config/color";

interface OrderItemProps {
  name: string;
  price: string;
}

const OrderItem: React.FC<OrderItemProps> = ({ name, price }) => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.text}>{name}</Text>
      </View>
      <View>
        <Text style={[styles.text, styles.price]}>{price}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  text: {
    color: Color.abu,
  },
  price: {
    fontWeight: "500",
  },
});

export default OrderItem;
