import * as React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Platform,
  StatusBar,
} from "react-native";
import Color from "../../config/color";

const CanteenHeader: React.FC = () => {
  return (
    <View style={styles.header}>
      <View style={styles.textContainer}>
        <Text style={styles.title}>Available Canteen</Text>
        <Text style={styles.subtitle}>Choose what you desire</Text>
      </View>
      <Image
        source={require("../../assets/Logo/Logo.png")}
        style={styles.icon}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingTop:
      Platform.OS === "android" ? (StatusBar.currentHeight ?? 0) + 20 : 0,
    backgroundColor: Color.primary,
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: Color.white,
  },
  subtitle: {
    fontSize: 14,
    color: Color.white,
  },
  icon: {
    width: 40,
    height: 40,
    verticalAlign: "middle",
  },
});

export default CanteenHeader;
