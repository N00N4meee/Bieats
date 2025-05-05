import React from "react";
import { Text, Pressable, StyleSheet } from "react-native";
import { twMerge } from "tailwind-merge";

interface LoginOptionProps {
  title: string;
  onPress: () => void;
  isActive?: boolean;
}

const LoginOption: React.FC<LoginOptionProps> = ({
  title,
  onPress,
  isActive = false,
}) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        isActive && styles.activeContainer,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.text, isActive && styles.activeText]}>{title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  activeContainer: {
    backgroundColor: "#FF3131", // Red color for active state
  },
  pressed: {
    opacity: 0.8,
  },
  text: {
    fontSize: 16,
    fontWeight: "500",
    color: "#6B7280", // Gray color for inactive text
  },
  activeText: {
    color: "white", // White text for active state
  },
});

export default LoginOption;
