import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Header from "../HeadbarNavbar/Headbar";
import BottomNavbar from "../HeadbarNavbar/BottomNavbarUser";
import Color from "../../config/color";

const couponList = [
  { id: "DISKON10", label: "Diskon 10% (min. Rp20.000)", min: 20000, percent: 10 },
  { id: "DISKON20", label: "Diskon 20% (min. Rp50.000)", min: 50000, percent: 20 },
];

const manualPromoCodes = [
  { code: "HEMAT30", label: "Diskon 30% (min. Rp70.000)", min: 70000, percent: 30 },
];

const PromoPage: React.FC = () => {
  const navigation = useNavigation<any>();

  const handleUseNow = (promoId: string) => {
    navigation.navigate("Menu")
  };

  return (
    <View style={styles.container}>
      <Header title="Promo" />

      <ScrollView style={styles.content}>
        <Text style={styles.title}>Promo Otomatis</Text>
        {couponList.map((promo) => (
          <View key={promo.id} style={styles.promoCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.promoLabel}>{promo.label}</Text>
              <TouchableOpacity
                style={styles.useNowButton}
                onPress={() => handleUseNow(promo.id)}
              >
                <Text style={styles.useNowText}>Use Now</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.promoDetail}>
              Min. belanja: Rp {promo.min.toLocaleString()}
            </Text>
          </View>
        ))}

        <Text style={styles.title}>Kode Promo Manual</Text>
        {manualPromoCodes.map((promo) => (
          <View key={promo.code} style={styles.promoCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.promoLabel}>{promo.label}</Text>
              <TouchableOpacity
                style={styles.useNowButton}
                onPress={() => handleUseNow(promo.code)}
              >
                <Text style={styles.useNowText}>Use Now</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.promoDetail}>
              Min. belanja: Rp {promo.min.toLocaleString()}
            </Text>
            <Text style={styles.promoCode}>Gunakan kode: {promo.code}</Text>
          </View>
        ))}

        <View style={{ height: 100 }} />
      </ScrollView>

      <BottomNavbar />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.background,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
    color: Color.primary,
  },
  promoCard: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderColor: Color.primary,
    borderWidth: 2,
  },
  cardHeader: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center", 

},
  promoLabel: {
    fontSize: 16,
    fontWeight: "bold",
    color: Color.primary,
    flex: 1,
    marginRight: 10,
  },
  promoDetail: {
    fontSize: 14,
    color: Color.black,
    marginBottom: 4,
  },
  promoCode: {
    fontSize: 14,
    fontStyle: "italic",
    color: Color.black,
  },
  useNowButton: {
    backgroundColor: Color.primary,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  useNowText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 13,
    alignItems: "center",
  },
});

export default PromoPage;
