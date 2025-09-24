import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Platform,
} from "react-native";
import CanteenMenu from "../CanteenMenu/CanteenMenu";
import IncomingOrders from "../IncomingOrders/IncomingOrders";
import Color from "../../config/color";

const BottomNavigation = () => {
  const [activeScreen, setActiveScreen] = useState("Menu");

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flex: 1 }}>
        {activeScreen === "Menu" ? <CanteenMenu /> : <IncomingOrders />}
      </View>

      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={[
            styles.navButton,
            activeScreen === "Menu" && styles.activeButton,
          ]}
          onPress={() => setActiveScreen("Menu")}
        >
          <Text style={styles.navText}>Menu 🍴</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.navButton,
            activeScreen === "Orders" && styles.activeButton,
          ]}
          onPress={() => setActiveScreen("Orders")}
        >
          <Text style={styles.navText}>Orders 🧾</Text>
        </TouchableOpacity>
      </View>

      {/* Optional spacer untuk Android agar aman dari tombol sistem */}
      {Platform.OS === "android" && <View style={styles.navBarSpacer} />}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.background,
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: Color.primary,
    paddingVertical: 10,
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
    color: Color.white,
    fontSize: 16,
    fontWeight: "bold",
  },
  navBarSpacer: {
    height: 40, // tinggi spacer agar tidak tertutup nav bar sistem
    backgroundColor: "#000000", // warna hitam untuk menyatu dengan sistem nav bar
  },
});

export default BottomNavigation;
