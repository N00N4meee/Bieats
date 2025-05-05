import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import Color from "../../config/color";

interface CheckoutItemProps {
  name: string;
  price: number;
  quantity: number;
  imageUrl: any;
  onEdit?: () => void;
}

const CheckoutItem: React.FC<CheckoutItemProps> = ({
  name,
  price,
  quantity,
  imageUrl,
  onEdit,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={imageUrl} style={styles.image} />
      </View>
      <View style={styles.detailsContainer}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.quantity}>x {quantity}</Text>
        <Text style={styles.price}>Rp {price.toLocaleString()}</Text>
      </View>
      <TouchableOpacity onPress={onEdit} style={styles.editButton}>
        <Text style={styles.editButtonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Color.white,
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  imageContainer: {
    marginRight: 16,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: 8,
  },
  detailsContainer: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  quantity: {
    fontSize: 14,
    color: Color.abuMuda,
  },
  price: {
    fontSize: 14,
    color: Color.abuTua,
  },
  editButton: {
    backgroundColor: Color.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  editButtonText: {
    color: Color.white,
    fontSize: 14,
    fontWeight: "bold",
  },
});

export default CheckoutItem;
