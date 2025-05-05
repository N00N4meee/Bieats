import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
} from "react-native";
import LoginOption from "./LoginOption";

const LoginScreen: React.FC = () => {
  const [activeLoginType, setActiveLoginType] = useState<"user" | "canteen">(
    "user"
  );

  const handleLoginTypeChange = (type: "user" | "canteen") => {
    setActiveLoginType(type);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="white" barStyle="dark-content" />
      <View style={styles.container}>
        <View style={styles.headerContainer}>
          <Text style={styles.welcomeText}>Welcome Back</Text>
          <Text style={styles.subheaderText}>Login to your account</Text>
        </View>

        <Image
          source={{
            uri: "https://cdn.builder.io/api/v1/image/assets/TEMP/f44b461a91efb17b46003b3ca47e14a99eb40fcc",
          }}
          style={styles.logo}
          resizeMode="contain"
          accessibilityLabel="Logo Red"
        />

        <View style={styles.loginOptionsContainer}>
          <LoginOption
            title="Login as user"
            onPress={() => handleLoginTypeChange("user")}
            isActive={activeLoginType === "user"}
          />
          <LoginOption
            title="Login as canteen"
            onPress={() => handleLoginTypeChange("canteen")}
            isActive={activeLoginType === "canteen"}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "white",
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    backgroundColor: "white",
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 8,
  },
  subheaderText: {
    fontSize: 18,
    color: "#6B7280",
  },
  logo: {
    width: 174,
    height: 143,
    marginBottom: 102,
  },
  loginOptionsContainer: {
    flexDirection: "row",
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    padding: 4,
    width: "100%",
  },
});

export default LoginScreen;
