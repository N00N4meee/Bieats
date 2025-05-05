import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from "react-native";

const LoginScreen: React.FC = () => {
  const handleUserLogin = () => {
    console.log("User login selected");
  };

  const handleCanteenLogin = () => {
    console.log("Canteen login selected");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.contentContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.welcomeText}>Welcome Back</Text>
          <Text style={styles.subtitleText}>Login to your account</Text>
        </View>

        {/* Ganti dengan logo yang sesuai */}
        <Image
          source={require("../../assets/Logo/Logo red.png")} 
          style={styles.logo}
          resizeMode="contain"
        />

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.loginButton} onPress={handleUserLogin}>
            <Text style={styles.loginButtonText}>Login as user</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.loginButton} onPress={handleCanteenLogin}>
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
    backgroundColor: "white",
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
    color: "#D70000", // Merah sesuai dengan gambar
    marginBottom: 8,
  },
  subtitleText: {
    fontSize: 16,
    color: "#6B7280",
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
    backgroundColor: "#FF3131",
    padding: 12,
    width: "100%",
    alignItems: "center",
    borderRadius: 8,
    marginBottom: 12,
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
  },
});

export default LoginScreen;
