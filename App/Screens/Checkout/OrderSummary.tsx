import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
} from "react-native";
import Color from "../../config/color";

interface OrderSummaryProps {
  subtotal: number;
  serviceFee: number;
  pickupTime: string;
  paymentMethod: string;
  onPlaceOrder: () => void;
  onPaymentChange: (method: string) => void;
  isCartEmpty: boolean;
  discount: number;
}

const paymentMethods = [
  { id: "bipay", label: "BiPay" },
  { id: "paypal", label: "PayPal" },
  { id: "gopay", label: "GoPay" },
  { id: "ovo", label: "OVO" },
];

const OrderSummary: React.FC<OrderSummaryProps> = ({
  subtotal,
  serviceFee,
  pickupTime,
  paymentMethod,
  onPlaceOrder,
  onPaymentChange,
  isCartEmpty,
  discount,
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const tax = Math.floor(subtotal * 0.1);
  const total = subtotal + serviceFee + tax - discount;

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
        <View style={styles.totalContainer}>
          <Text style={styles.totalText}>Total</Text>
          <Text style={styles.totalAmount}>Rp {total.toLocaleString()}</Text>
        </View>
      </View>

      <View style={styles.pickupTimeContainer}>
        <Text style={styles.pickupTimeText}>Pick-up Time</Text>
        <TextInput
          style={styles.pickupTimeInput}
          value={pickupTime}
          editable={false}
        />
      </View>

      <View style={styles.paymentContainer}>
        <Text style={styles.paymentText}>Payment Method</Text>
        <TouchableOpacity
          style={styles.dropdownButton}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.dropdownButtonText}>
            {paymentMethods.find((m) => m.id === paymentMethod)?.label || "Select Payment"}
          </Text>
        </TouchableOpacity>

        <Modal visible={modalVisible} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              <FlatList
                data={paymentMethods}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.modalItem}
                    onPress={() => {
                      onPaymentChange(item.id);
                      setModalVisible(false);
                    }}
                  >
                    <Text style={styles.modalItemText}>{item.label}</Text>
                  </TouchableOpacity>
                )}
              />
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.closeButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>

      <TouchableOpacity
        onPress={onPlaceOrder}
        style={[
          styles.placeOrderButton,
          isCartEmpty && { backgroundColor: "#ccc" },
        ]}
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
    borderRadius: 8,
    margin: 16,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  paymentDetailsContainer: {
    backgroundColor: Color.white,
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  detailLabel: {
    fontSize: 14,
    color: Color.abuMuda,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: "bold",
    color: Color.black,
  },
  totalContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: Color.abu,
    paddingTop: 8,
  },
  totalText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  totalAmount: {
    fontSize: 16,
    fontWeight: "bold",
  },
  pickupTimeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  pickupTimeText: {
    fontSize: 14,
    color: Color.white,
  },
  pickupTimeInput: {
    backgroundColor: Color.white,
    padding: 8,
    borderRadius: 8,
    fontSize: 14,
    marginLeft: 8,
  },
  paymentContainer: {
    marginBottom: 16,
    alignItems: "center",
  },
  paymentText: {
    fontSize: 14,
    color: Color.white,
    marginBottom: 4,
  },
  dropdownButton: {
    backgroundColor: Color.white,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    width: 200,
  },
  dropdownButtonText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContainer: {
    backgroundColor: Color.white,
    padding: 20,
    borderRadius: 8,
    width: 250,
    alignItems: "center",
  },
  modalItem: {
    padding: 12,
    alignItems: "center",
  },
  modalItemText: {
    fontSize: 16,
  },
  closeButton: {
    marginTop: 10,
    padding: 10,
    backgroundColor: Color.primary,
    borderRadius: 8,
  },
  closeButtonText: {
    color: Color.white,
    fontSize: 16,
    fontWeight: "bold",
  },
  placeOrderButton: {
    backgroundColor: Color.white,
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  placeOrderButtonText: {
    color: Color.black,
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default OrderSummary;
