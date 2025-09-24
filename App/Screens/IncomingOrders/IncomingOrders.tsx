import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Platform,
  StatusBar,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import OrderCard from "./OrderCard";
import Header from "../HeadbarNavbar/Headbar";
import { useOrders } from "../../data/OrderContext";
import Color from "../../config/color";

const IncomingOrders: React.FC = () => {
  const navigation = useNavigation();
  const { orders, updateOrderStatus } = useOrders();

  return (
    <View style={styles.container}>
      <Header
        title="Incoming Orders"
        showBackButton
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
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
    backgroundColor: Color.background,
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
