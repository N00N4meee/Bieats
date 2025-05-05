import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

interface LoginButtonProps {
  title: string;
  onPress: () => void;
  active?: boolean;
}

const LoginButton: React.FC<LoginButtonProps> = ({
  title,
  onPress,
  active = false,
}) => {
  return (
    <TouchableOpacity
      style={[styles.button, active && styles.activeButton]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.buttonText, active && styles.activeButtonText]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    marginHorizontal: 4,
  },
  activeButton: {
    backgroundColor: "#FF3131", // Red color for active button
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#6B7280", // Gray color for inactive text
  },
  activeButtonText: {
    color: "white", // White text for active button
  },
});

export default LoginButton;
