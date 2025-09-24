import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useOrders } from "../../data/OrderContext";
import Header from "../HeadbarNavbar/Headbar"
import BottomNavbar from "../HeadbarNavbar/BottomNavbarUser";
import HistoryItem from "./HistoryItem";
import Color from "../../config/color";

const HistoryPage = () => {
  const { orders } = useOrders();

  return (
    <View style={styles.screen}>
      <Header title='History' />
      <View style={styles.container}>
        {orders.length === 0 ? (
          <Text style={styles.emptyText}>Belum ada riwayat pembelian</Text>
        ) : (
          <FlatList
            data={orders}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <HistoryItem order={item} />}
            contentContainerStyle={styles.listContainer}
          />
        )}
      </View>
      <BottomNavbar />
    </View>
  );
};

const styles = StyleSheet.create({
  screen:{
    flex:1,
    backgroundColor: Color.background,
  },
  container: {
    flex: 1,
    backgroundColor: Color.background,
    marginTop: 20,
    paddingHorizontal: 16,
  },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
    color: Color.primary,
  },
  listContainer: {
    paddingBottom: 16,
  },
  emptyText: {
    textAlign: "center",
    color: Color.abuMuda,
    fontSize: 16,
    marginTop: 20,
  },
});

export default HistoryPage;
