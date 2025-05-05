import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import CanteenMenu from "../CanteenMenu/CanteenMenu";
import IncomingOrders from "../IncomingOrders/IncomingOrders";
import Color from "../../config/color";

const BottomNavigation = () => {
  const [activeScreen, setActiveScreen] = useState("Menu");

  return (
    <View style={styles.container}>
      {activeScreen === "Menu" ? <CanteenMenu /> : <IncomingOrders />}

      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={[
            styles.navButton,
            activeScreen === "Menu" && styles.activeButton,
          ]}
          onPress={() => setActiveScreen("Menu")}
        >
          <Text style={styles.navText}> Menu</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.navButton,
            activeScreen === "Orders" && styles.activeButton,
          ]}
          onPress={() => setActiveScreen("Orders")}
        >
          <Text style={styles.navText}> Orders</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: Color.primary,
    paddingVertical: 10,
    position: "absolute",
    bottom: 0,
    width: "100%",
  },
  navButton: {
    padding: 10,
  },
  activeButton: {
    backgroundColor: Color.abu,
    borderRadius: 10,
    paddingHorizontal: 20,
  },
  navText: {
    color: Color.black,
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default BottomNavigation;
