import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Color from "../../config/color";

interface OrderSummaryProps {
  subtotal: number;
  serviceFee: number;
  pickupTime: string;
  paymentMethod: string;
  onPlaceOrder: () => void;
  isCartEmpty: boolean;
  discount: number;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({
  subtotal,
  serviceFee,
  pickupTime,
  paymentMethod,
  onPlaceOrder,
  isCartEmpty,
  discount,
}) => {
  const tax = Math.floor(subtotal * 0.1);
  const total = subtotal + tax + serviceFee - discount;

  return (
    <View style={styles.container}>
      <View style={styles.paymentDetailsContainer}>
        <Text style={styles.sectionTitle}>Payment Details</Text>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Subtotal</Text>
          <Text style={styles.detailValue}>Rp {subtotal.toLocaleString()}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Tax (10%)</Text>
          <Text style={styles.detailValue}>Rp {tax.toLocaleString()}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Service Fee</Text>
          <Text style={styles.detailValue}>Rp {serviceFee.toLocaleString()}</Text>
        </View>
        {discount > 0 && (
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Discount</Text>
            <Text style={styles.detailValue}>- Rp {discount.toLocaleString()}</Text>
          </View>
        )}
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Pickup Time</Text>
          <Text style={styles.detailValue}>{pickupTime}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Payment Method</Text>
          <Text style={styles.detailValue}>{paymentMethod.toUpperCase()}</Text>
        </View>
        <View style={styles.totalContainer}>
          <Text style={styles.totalText}>Total</Text>
          <Text style={styles.totalAmount}>Rp {total.toLocaleString()}</Text>
        </View>
      </View>

      <TouchableOpacity
        onPress={onPlaceOrder}
        style={[styles.placeOrderButton, isCartEmpty && { backgroundColor: "#ccc" }]}
        disabled={isCartEmpty}
      >
        <Text style={styles.placeOrderButtonText}>Place Order</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.primary,
    padding: 16,
    margin: 16,
    borderRadius: 8,
  },
  paymentDetailsContainer: {
    backgroundColor: Color.white,
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  sectionTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 8 },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  detailLabel: { fontSize: 14, color: Color.abuMuda },
  detailValue: { fontSize: 14, fontWeight: "bold", color: Color.black },
  totalContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: Color.abu,
    paddingTop: 8,
    marginTop: 8,
  },
  totalText: { fontSize: 16, fontWeight: "bold" },
  totalAmount: { fontSize: 16, fontWeight: "bold" },
  placeOrderButton: {
    backgroundColor: Color.white,
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 12,
  },
  placeOrderButtonText: {
    color: Color.black,
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default OrderSummary;
