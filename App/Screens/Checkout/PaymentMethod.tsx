import * as React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import Color from "../../config/color";

const paymentMethods = [
  { id: "bipay", name: "BiPay", logo: "https://example.com/bipay.png" },
  { id: "paypal", name: "PayPal", logo: "https://example.com/paypal.png" },
  { id: "gopay", name: "GoPay", logo: "https://example.com/gopay.png" },
  { id: "ovo", name: "OVO", logo: "https://example.com/ovo.png" },
];

const PaymentMethod: React.FC<{
  onSelect: (method: string) => void;
  selectedMethod: string;
}> = ({ onSelect, selectedMethod }) => {
  return (
    <View>
      {paymentMethods.map((method) => (
        <TouchableOpacity
          key={method.id}
          style={styles.container}
          onPress={() => onSelect(method.id)}
        >
          <View style={styles.radioContainer}>
            <View style={styles.radioBorder}>
              {selectedMethod === method.id && (
                <View style={styles.radioInner} />
              )}
            </View>
            <Text style={styles.paymentText}>{method.name}</Text>
          </View>
          <Image
            source={{ uri: method.logo }}
            style={styles.logo}
            resizeMode="contain"
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "white",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 8,
  },
  radioContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  radioBorder: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Color.blue,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Color.blue,
  },
  paymentText: {
    fontWeight: "500",
  },
  logo: {
    width: 32,
    height: 32,
  },
});

export default PaymentMethod;
