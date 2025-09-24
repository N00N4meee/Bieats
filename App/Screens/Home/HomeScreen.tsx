import * as React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity, // 🟢 MODIFIED: import TouchableOpacity
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import Header from "../HeadbarNavbar/Headbar";
import BottomNavbar from "../HeadbarNavbar/BottomNavbarUser";
import Color from "../../config/color";
import { useUserContext } from "../../data/UserContext";
import { ActionButton, CanteenItem, Canteen } from "./Components";

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { currentUser } = useUserContext();
  const fullname = currentUser?.fullname ?? "Guest";

  const canteens: Canteen[] = [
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

  const handleStartNewCourse = () => {
    navigation.navigate("AvailCanteen");
  };

  const handleNavigateToMenu = (canteen: Canteen) => {
    navigation.navigate("Menu");
  };

  return (
    <View style={styles.screen}>
      <Header title="Home" />
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.container}>
          <View style={styles.welcomeSection}>
            <Text style={styles.welcomeText}>Welcome back, {fullname}!</Text>
            <Text style={styles.subtitleText}>Ready to eat something?</Text>
          </View>

          <View style={styles.newCourseButtonContainer}>
            <ActionButton
              title="See More Canteen"
              onPress={handleStartNewCourse}
              fullWidth
            />
          </View>

          <View style={styles.courseListContainer}>
            <Text style={styles.courseListTitle}>Popular Canteens</Text>
            {canteens.map((canteen) => (
              <View key={canteen.id} style={styles.courseItemWrapper}>
                {/* 🟢 MODIFIED: Bungkus dengan TouchableOpacity */}
                <TouchableOpacity onPress={() => handleNavigateToMenu(canteen)}>
                  <CanteenItem canteen={canteen} />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
      <BottomNavbar />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Color.background,
  },
  scrollViewContent: {
    paddingBottom: 80,
  },
  container: {
    flexDirection: "column",
    width: "100%",
    padding: 24,
    paddingTop: 30,
  },
  welcomeSection: {
    marginTop: 20,
    marginBottom: 32,
  },
  welcomeText: {
    color: Color.primary,
    fontSize: 28,
    fontWeight: "700",
    lineHeight: 42,
    marginBottom: 8,
  },
  subtitleText: {
    color: Color.subText,
    fontSize: 16,
    lineHeight: 24,
  },
  newCourseButtonContainer: {
    justifyContent: "center",
    marginBottom: 40,
  },
  courseListContainer: {
    marginTop: 20,
  },
  courseListTitle: {
    color: Color.primary,
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 30,
    marginBottom: 20,
  },
  courseItemWrapper: {
    marginBottom: 10,
  },
});

export default HomeScreen;
