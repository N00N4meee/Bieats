import * as React from "react";
import { View, FlatList, StyleSheet } from "react-native";
import CanteenHeader from "./CanteenHeader";
import CanteenCard from "./CanteenCard";
import Color from "../../config/color";

interface CanteenItem {
  id: string;
  image: string;
  title: string;
  subtitle: string;
}

const canteenData: CanteenItem[] = [
  {
    id: "1",
    image: require("../../assets/MenuList/Bubur Ayam.png"),
    title: "Bubur Ayam Pak Yono",
    subtitle: "Porridge, Rice, Chicken",
  },
  {
    id: "2",
    image: require("../../assets/MenuList/Sate Kambing.png"),
    title: "Sate Kambing Budi",
    subtitle: "Satay, Chicken, Meat",
  },
  {
    id: "3",
    image: require("../../assets/MenuList/Bakmie Ayam.png"),
    title: "Bakmi Ayam Bang Jago",
    subtitle: "Noodle, Chicken",
  },
];

const AvailableCanteen: React.FC = () => {
  return (
    <View style={styles.container}>
      <CanteenHeader />
      <FlatList
        data={canteenData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CanteenCard
            image={item.image}
            title={item.title}
            subtitle={item.subtitle}
          />
        )}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.background,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
});

export default AvailableCanteen;
