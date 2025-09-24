import * as React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import Color from "../../config/color";

export interface ActionButtonProps {
  title: string;
  onPress?: () => void;
  fullWidth?: boolean;
  style?: any;
}

export const ActionButton: React.FC<ActionButtonProps> = ({
  title,
  onPress,
  fullWidth = false,
  style,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        fullWidth ? styles.fullWidth : styles.compact,
        style,
      ]}
      onPress={onPress}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

export interface Course {
  id: string;
  title: string;
  icon: string;
}

export interface CourseItemProps {
  course: Course;
  onStartPress: (courseId: string) => void;
}

export const CourseItem: React.FC<CourseItemProps> = ({ course, onStartPress }) => {
  return (
    <View style={styles.courseContainer}>
      <View style={styles.courseInfo}>
        <Text style={styles.courseIcon}>{course.icon}</Text>
        <Text style={styles.courseTitle}>{course.title}</Text>
      </View>
      <ActionButton
        title="Start"
        onPress={() => onStartPress(course.id)}
      />
    </View>
  );
};

export interface Canteen {
  id: string;
  image: any;
  title: string;
  subtitle: string;
}

export interface CanteenItemProps {
  canteen: Canteen;
}

export const CanteenItem: React.FC<CanteenItemProps> = ({ canteen }) => {
  return (
    <View style={styles.canteenContainer}>
      <View style={styles.canteenImageWrapper}>
        <Image source={canteen.image} style={styles.canteenImage} />
      </View>
      <View style={styles.canteenTextContainer}>
        <Text style={styles.canteenTitle}>{canteen.title}</Text>
        <Text style={styles.canteenSubtitle}>{canteen.subtitle}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Color.primary,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  fullWidth: {
    width: "100%",
    maxWidth: 316,
    height: 42,
    borderRadius: 12,
  },
  compact: {
    paddingHorizontal: 28,
    paddingVertical: 8,
    borderRadius: 8,
  },
  buttonText: {
    color: Color.white,
    fontSize: 14,
    fontWeight: "700",
    textAlign: "center",
  },
  courseContainer: {
    width: "100%",
    height: 69,
    backgroundColor: Color.primary,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    justifyContent: "space-between",
    borderWidth: 2,
    borderColor: Color.lightBlue,
  },
  courseInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 24,
  },
  courseIcon: {
    color: Color.white,
    fontSize: 20,
  },
  courseTitle: {
    color: Color.primary,
    fontSize: 16,
    fontWeight: "700",
  },
  canteenContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Color.white,
    borderRadius: 12,
    padding: 12,
    borderWidth: 2,
    borderColor: Color.primary,
  },
  canteenImageWrapper: {
    width: 56,
    height: 56,
    borderRadius: 8,
    overflow: "hidden",
    marginRight: 16,
  },
  canteenImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  canteenTextContainer: {
    flex: 1,
  },
  canteenTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: Color.primary,
  },
  canteenSubtitle: {
    fontSize: 12,
    color: Color.subText,
  },
});
