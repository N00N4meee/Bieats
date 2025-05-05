import * as React from "react";
import { View, Text, StyleSheet } from "react-native";
import Color from "../../config/color";

interface IngredientItemProps {
  name: string;
}

const IngredientItem = ({ name }: IngredientItemProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.dot} />
      <Text style={styles.text}>{name}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  dot: {
    height: 8,
    width: 8,
    borderRadius: 4,
    backgroundColor: Color.abu,
    marginRight: 8,
  },
  text: {
    color: "#4B5563",
  },
});

export default IngredientItem;
