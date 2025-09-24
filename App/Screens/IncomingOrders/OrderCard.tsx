import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import OrderItem from "./OrderItem";
import Color from "../../config/color";

interface OrderItemType {
  name: string;
  quantity: number;
  price: number;
  note?: string;
}

interface OrderCardProps {
  orderId: string;
  status: string;
  items: OrderItemType[];
  pickupTime: string;
  onAccept: () => void;
  onReject: () => void;
}

const formatRupiah = (amount: number) => {
  return `Rp ${amount.toLocaleString("id-ID")}`;
};

const OrderCard: React.FC<OrderCardProps> = ({
  orderId,
  status,
  items,
  pickupTime,
  onAccept,
  onReject,
}) => {
  const totalPrice = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  const getStatusStyle = () => {
    switch (status) {
      case "Pending":
        return { backgroundColor: "#FEF3C7", color: "#B45309" };
      case "Accepted":
        return { backgroundColor: "#D1FAE5", color: "#065F46" };
      case "Rejected":
        return { backgroundColor: "#FEE2E2", color: "#991B1B" };
      default:
        return { backgroundColor: "#F3F4F6", color: "#4B5563" };
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.orderText}>Orders #{orderId}</Text>
          <View style={styles.pickupTimeContainer}>
            <Text style={styles.pickupTimeLabel}>Pickup at:</Text>
            <Text style={styles.pickupTimeValue}>{pickupTime}</Text>
          </View>
        </View>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: getStatusStyle().backgroundColor },
          ]}
        >
          <Text style={[styles.statusText, { color: getStatusStyle().color }]}>
            {status}
          </Text>
        </View>
      </View>

      <View style={styles.itemsContainer}>
        {items.map((item, index) => (
          <View key={index} style={{ marginBottom: 8 }}>
            <OrderItem
              name={`${item.quantity}x ${item.name}`}
              price={formatRupiah(item.price)}
            />
            {item.note ? (
              <Text style={styles.noteText}>Note: {item.note}</Text>
            ) : null}
          </View>
        ))}
      </View>

      <View style={styles.totalContainer}>
        <Text style={styles.totalText}>Total: {formatRupiah(totalPrice)}</Text>
      </View>

      {status === "Pending" && (
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            onPress={onReject}
            style={[styles.button, styles.rejectButton]}
          >
            <Text style={styles.rejectText}>Reject</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onAccept}
            style={[styles.button, styles.acceptButton]}
          >
            <Text style={styles.acceptText}>Accept</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Color.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Color.abu,
    shadowColor: Color.black,
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    overflow: "hidden",
    marginBottom: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Color.abu,
  },
  orderText: {
    fontWeight: "bold",
    color: Color.black,
    fontSize: 20,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "500",
  },
  itemsContainer: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Color.abu,
  },
  totalContainer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: Color.abu,
    alignItems: "flex-end",
  },
  totalText: {
    fontSize: 16,
    fontWeight: "bold",
    color: Color.black,
  },
  buttonContainer: {
    flexDirection: "row",
    padding: 12,
  },
  button: {
    flex: 1,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: "center",
  },
  rejectButton: {
    backgroundColor: Color.white,
    borderWidth: 1,
    borderColor: Color.primary,
    marginRight: 5,
  },
  acceptButton: {
    backgroundColor: "#10B981",
    marginLeft: 5,
  },
  rejectText: {
    color: Color.primary,
    fontWeight: "500",
  },
  acceptText: {
    color: Color.white,
    fontWeight: "500",
  },
  pickupTimeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  pickupTimeLabel: {
    color: Color.abu,
    fontWeight: "500",
  },
  pickupTimeValue: {
    color: Color.black,
  },
  noteText: {
    fontStyle: "italic",
    color: "gray",
    marginLeft: 8,
    marginTop: 2,
  },
});

export default OrderCard;
