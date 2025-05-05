import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Color from "../../config/color";

const Login: React.FC = () => {
  const navigation = useNavigation<any>();

  const handleUserLogin = () => {
    navigation.navigate("AvailCanteen"); // Navigasi ke AvailCanteen
  };

  const handleCanteenLogin = () => {
    navigation.navigate("BottomTabs"); // Navigasi ke CanteenOption (CanteenChoose tidak ditemukan)
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.contentContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.welcomeText}>Welcome Back</Text>
          <Text style={styles.subtitleText}>Login to your account</Text>
        </View>

        <Image
          source={require("../../assets/Logo/Logo red.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleUserLogin}
          >
            <Text style={styles.loginButtonText}>Login as user</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleCanteenLogin}
          >
            <Text style={styles.loginButtonText}>Login as canteen</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
    alignItems: "center",
    justifyContent: "center",
  },
  contentContainer: {
    alignItems: "center",
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "bold",
    color: Color.primary,
    marginBottom: 8,
  },
  subtitleText: {
    fontSize: 16,
    color: Color.abu,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 50,
  },
  buttonContainer: {
    width: "80%",
    alignItems: "center",
  },
  loginButton: {
    backgroundColor: Color.primary,
    padding: 12,
    width: "100%",
    alignItems: "center",
    borderRadius: 8,
    marginBottom: 12,
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: Color.white,
  },
});

export default Login;
