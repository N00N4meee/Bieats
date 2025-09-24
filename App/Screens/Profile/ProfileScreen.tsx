import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useUserContext } from "../../data/UserContext";
import { ProfileSection, InputField } from "./UIComponents";
import Header from "../HeadbarNavbar/Headbar";
import BottomNavbar from "../HeadbarNavbar/BottomNavbarUser";
import Color from "../../config/color";

const ProfileScreen = () => {
  const { currentUser } = useUserContext();
  const [showPassword, setShowPassword] = useState(false);
  const navigation = useNavigation<any>();

  const handleLogout = () => {
    navigation.navigate("LoginSelection");
  };

  return (
    <View style={styles.wrapper}>
      <Header title="Profile" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <ProfileSection
            avatarUrl={require("../../assets/Icon/profile.png")}
            username={currentUser?.fullname ?? "Guest"}
            role={currentUser?.nim ? `NIM: ${currentUser.nim}` : "Unknown"}
          />

          <View style={styles.inputGroup}>
            <InputField label="NIM:" value={currentUser?.nim ?? "-"} />
            <InputField label="Fullname:" value={currentUser?.fullname ?? "-"} />
            <InputField label="Email:" value={currentUser?.email ?? "-"} />
            <InputField
              label="Password:"
              value={showPassword ? currentUser?.password ?? "" : "************"}
              isPassword={!showPassword}
              showIcon={true}
              iconUrl={
                showPassword
                  ? require("../../assets/Icon/view.png")
                  : require("../../assets/Icon/hide.png")
              }
              onIconPress={() => setShowPassword(!showPassword)}
            />
          </View>

          {/* Tombol Logout */}
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <BottomNavbar />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: Color.background,
  },
  container: {
    alignItems: "center",
    paddingVertical: 20,
    paddingHorizontal: 10,
    paddingTop: 30,
    paddingBottom: 20,
  },
  card: {
    borderRadius: 20,
    backgroundColor: Color.primary,
    padding: 17,
    marginBottom: 20,
    width: "100%",
    maxWidth: 360,
    shadowColor: Color.black,
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  inputGroup: {
    marginTop: 30,
    gap: 14,
  },
  logoutButton: {
    marginTop: 30,
    backgroundColor: Color.abuMuda,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  logoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default ProfileScreen;
