import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { OrderType } from "../../data/OrderContext";
import HistoryItemDetail from "./HistoryItemDetail";
import Color from "../../config/color";

const HistoryItem = ({ order }: { order: OrderType }) => {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.orderId}>Order ID: #{order.id}</Text>
        <Text style={[styles.status, styles[`status${order.status}`]]}>
          {order.status}
        </Text>
      </View>

      <Text style={styles.pickupTime}>Pickup Time: {order.pickupTime}</Text>

      <View style={styles.divider} />

      {order.items.map((item) => (
        <HistoryItemDetail key={item.id} item={item} />
      ))}

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>Rp{order.total.toLocaleString()}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 2,
    borderColor: Color.primary,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    backgroundColor: "white",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  orderId: {
    fontWeight: "bold",
    color: Color.primary,
    fontSize: 14,
  },
  status: {
    fontWeight: "bold",
    textTransform: "uppercase",
    fontSize: 12,
  },
  statusPending: { color: "orange" },
  statusAccepted: { color: "green" },
  statusRejected: { color: "red" },
  pickupTime: {
    marginBottom: 10,
    fontSize: 12,
    color: Color.abu,
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 10,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    paddingTop: 8,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: "bold",
  },
  totalValue: {
    fontSize: 15,
    fontWeight: "bold",
    color: Color.primary,
  },
});

export default HistoryItem;
