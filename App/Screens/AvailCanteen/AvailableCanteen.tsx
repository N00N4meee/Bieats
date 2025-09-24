import * as React from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Header from "../HeadbarNavbar/Headbar";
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
  const navigation = useNavigation<any>();

  const handleBackPress = () => {
    navigation.navigate("Home"); // pastikan "Home" adalah nama route di navigator-mu
  };

  return (
    <View style={styles.container}>
      <Header
        title="Available Canteen"
        showBackButton={true}
        onBackPress={handleBackPress}
      />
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
