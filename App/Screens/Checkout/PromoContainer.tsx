import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import Color from "../../config/color";

const couponList = [
  { id: "DISKON10", label: "Diskon 10% (min. Rp20.000)", min: 20000, percent: 10 },
  { id: "DISKON20", label: "Diskon 20% (min. Rp50.000)", min: 50000, percent: 20 },
];

interface PromoContainerProps {
  subtotal: number;
  selectedCoupon: string | null;
  setSelectedCoupon: (id: string | null) => void;
  promoCode: string;
  setPromoCode: (code: string) => void;
  onValidatePromo: () => void;
}

const PromoContainer: React.FC<PromoContainerProps> = ({
  subtotal,
  selectedCoupon,
  setSelectedCoupon,
  promoCode,
  setPromoCode,
  onValidatePromo,
}) => {
  const [showCoupons, setShowCoupons] = useState(false);
  const availableCoupons = couponList.filter((coupon) => subtotal >= coupon.min);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Select Coupon</Text>
      <TouchableOpacity
        onPress={() => setShowCoupons((prev) => !prev)}
        style={styles.dropdown}
      >
        <Text>
          {selectedCoupon
            ? couponList.find((c) => c.id === selectedCoupon)?.label
            : "Pilih Kupon"}
        </Text>
      </TouchableOpacity>

      {showCoupons &&
        availableCoupons.map((coupon) => (
          <TouchableOpacity
            key={coupon.id}
            onPress={() => {
              setSelectedCoupon(coupon.id);
              setShowCoupons(false);
            }}
            style={styles.couponOption}
          >
            <Text>{coupon.label}</Text>
          </TouchableOpacity>
        ))}

      <Text style={styles.label}>Enter Promo Code</Text>
      <View style={styles.promoRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter code"
          value={promoCode}
          onChangeText={setPromoCode}
        />
        <TouchableOpacity style={styles.applyBtn} onPress={onValidatePromo}>
          <Text style={{ color: "white" }}>Apply</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { margin: 16 },
  label: { fontSize: 14, marginBottom: 4, fontWeight: "500" },
  dropdown: {
    backgroundColor: Color.white,
    padding: 12,
    borderRadius: 8,
    borderColor: "#E5E7EB",
    borderWidth: 1,
    marginBottom: 8,
  },
  couponOption: {
    padding: 8,
    backgroundColor: "#F3F4F6",
    borderRadius: 6,
    marginBottom: 4,
  },
  promoRow: { flexDirection: "row", alignItems: "center" },
  input: {
    flex: 1,
    backgroundColor: Color.white,
    padding: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  applyBtn: {
    marginLeft: 8,
    padding: 10,
    backgroundColor: Color.primary,
    borderRadius: 6,
  },
});

export default PromoContainer;