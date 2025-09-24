import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Platform,
  StatusBar,
  ViewStyle,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Color from "../../config/color";

type CanteenHeaderProps = {
  title: string;
  style?: ViewStyle;
  showBackButton?: boolean;
  onBackPress?: () => void;
};

const CanteenHeader: React.FC<CanteenHeaderProps> = ({
  title,
  style,
  showBackButton = false,
  onBackPress,
}) => {
  return (
    <View style={[styles.header, style]}>
      {showBackButton ? (
        <TouchableOpacity onPress={onBackPress} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Color.white} />
        </TouchableOpacity>
      ) : (
        <View style={styles.backButtonPlaceholder} />
      )}

      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
      </View>

      <Image
        source={require("../../assets/Logo/Logo.png")}
        style={styles.icon}
      />
    </View>
  );
};

export default CanteenHeader;

const styles = StyleSheet.create({
  header: {
    paddingTop: Platform.OS === "android" ? (StatusBar.currentHeight ?? 0) + 20 : 60,
    backgroundColor: Color.primary,
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderColor: "#000",
    borderWidth:2,
  },
  backButton: {
    paddingRight: 10,
  },
  backButtonPlaceholder: {
    width: 24,
    paddingRight: 10,
  },
  textContainer: {
    flex: 1,
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: Color.white,
  },
  icon: {
    width: 40,
    height: 40,
    resizeMode: "contain",
  },
});
