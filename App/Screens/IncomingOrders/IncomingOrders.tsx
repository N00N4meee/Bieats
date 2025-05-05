import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Platform,
  StatusBar,
} from "react-native";
import OrderCard from "./OrderCard";
import { useOrders } from "../OrderContext/OrderContext";
import Color from "../../config/color";

const IncomingOrders: React.FC = () => {
  const { orders, updateOrderStatus } = useOrders();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Canteen Menu</Text>
      </View>
      <ScrollView style={styles.scrollContainer} contentContainerStyle={{ paddingBottom: 100 }}>
        {orders.length > 0 ? (
          orders.map((order) => (
            <OrderCard
              key={order.id}
              orderId={order.id}
              status={order.status}
              items={order.items}
              pickupTime={order.pickupTime}
              onAccept={() => updateOrderStatus(order.id, "Accepted")}
              onReject={() => updateOrderStatus(order.id, "Rejected")}
            />
          ))
        ) : (
          <Text style={styles.emptyText}>No incoming orders</Text>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  header: {
    paddingTop:
      Platform.OS === "android" ? (StatusBar.currentHeight ?? 0) + 20 : 0,
    backgroundColor: Color.primary,
    padding: 20,
    alignItems: "center",
  },
  headerText: {
    color: Color.white,
    fontSize: 20,
    fontWeight: "bold",
  },
  scrollContainer: {
    flex: 1,
    padding: 20,
  },
  emptyText: {
    paddingTop: 20,
    textAlign: "center",
    fontSize: 20,
    color: Color.abu,
  },
});

export default IncomingOrders;
