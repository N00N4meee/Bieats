import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useUserContext } from "../../data/UserContext";
import Color from "../../config/color";

type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  Register: undefined;
};

const LoginScreen: React.FC = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { users, loginUser } = useUserContext();

  const [nim, setNim] = useState("");
  const [password, setPassword] = useState("");
  const [secureText, setSecureText] = useState(true);

  const handleLogin = () => {
    const foundUser = users.find(
      (u) => u.nim === nim && u.password === password
    );

    if (foundUser) {
      loginUser(foundUser);
      navigation.navigate("Home");
    } else {
      Alert.alert("Login Failed", "NIM or password is incorrect.");
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/Logo/Logo red.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.loginTitle}>Welcome Back!</Text>

      <TextInput
        placeholder="Enter your NIM"
        placeholderTextColor="#AAA"
        value={nim}
        onChangeText={setNim}
        style={styles.input}
      />

      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Enter your password"
          placeholderTextColor="#AAA"
          secureTextEntry={secureText}
          value={password}
          onChangeText={setPassword}
          style={styles.passwordInput}
        />
        <TouchableOpacity onPress={() => setSecureText(!secureText)}>
          <Ionicons
            name={secureText ? "eye-off-outline" : "eye-outline"}
            size={22}
            color="#888"
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={handleLogin} style={styles.loginButton}>
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.registerText}>
        Don't have an account?{" "}
        <Text
          style={styles.registerLink}
          onPress={() => navigation.navigate("Register")}
        >
          Register here
        </Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Color.background,
  },
  logo: {
    width: 180,
    height: 180,
    marginBottom: 16,
  },
  loginTitle: {
    color: Color.primary,
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 28,
  },
  input: {
    width: "100%",
    height: 48,
    borderColor: Color.primary,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 16,
    marginBottom: 16,
    backgroundColor: "#FAFAFA",
    color: "#000",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    height: 48,
    borderColor: Color.primary,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 16,
    marginBottom: 24,
    backgroundColor: "#FAFAFA",
  },
  passwordInput: {
    flex: 1,
    color: "#000",
  },
  loginButton: {
    width: "100%",
    height: 48,
    backgroundColor: Color.primary,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
    marginTop: 4,
  },
  loginText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  registerText: {
    marginTop: 24,
    fontSize: 14,
    color: "#333",
  },
  registerLink: {
    color: "#007BFF",
    fontWeight: "bold",
  },
});

export default LoginScreen;
