import * as React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import CheckoutItem from "./CheckoutItem";
import OrderSummary from "./OrderSummary";
import Header from "../HeadbarNavbar/Headbar";
import PromoContainer from "./PromoContainer";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useCart } from "../../data/CartContext";
import { useOrders } from "../../data/OrderContext";
import { useMenu } from "../../data/MenuContext";
import Color from "../../config/color";

const timeOptions = [20, 25, 30, 35, 40, 45, 50, 55, 60];

const couponList = [
  { id: "DISKON10", label: "Diskon 10% (min. Rp20.000)", min: 20000, percent: 10 },
  { id: "DISKON20", label: "Diskon 20% (min. Rp50.000)", min: 50000, percent: 20 },
];

const manualPromoCodes = [
  { code: "HEMAT30", label: "Diskon 30% (min. Rp70.000)", min: 70000, percent: 30 },
];

type RootStackParamList = {
  Home: undefined;
  Menu: undefined;
  Checkout: undefined;
  Waiting: undefined;
  CanteenMenu: undefined;
  IncomingOrders: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "Checkout">;

const Checkout = () => {
  const navigation = useNavigation<NavigationProp>();
  const { cart, clearCart, updateCartItem } = useCart();
  const { addOrder } = useOrders();
  const { decreaseStock } = useMenu();

  const [selectedPayment, setSelectedPayment] = React.useState("bipay");
  const [pickupDelay, setPickupDelay] = React.useState(20);
  const [pickupTime, setPickupTime] = React.useState("");

  const [selectedCoupon, setSelectedCoupon] = React.useState<string | null>(null);
  const [promoCode, setPromoCode] = React.useState("");
  const [validPromo, setValidPromo] = React.useState<{ percent: number } | null>(null);

  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);
  const intervalRef = React.useRef<NodeJS.Timeout | null>(null);

  React.useEffect(() => {
    const updatePickupTime = () => {
      setPickupTime(
        new Date(Date.now() + pickupDelay * 60000).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };

    updatePickupTime();

    const now = new Date();
    const msUntilNextMinute = 60000 - (now.getSeconds() * 1000 + now.getMilliseconds());

    timeoutRef.current = setTimeout(() => {
      updatePickupTime();
      intervalRef.current = setInterval(updatePickupTime, 60000);
    }, msUntilNextMinute);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [pickupDelay]);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const couponDiscount = couponList.find(
    (c) => c.id === selectedCoupon && subtotal >= c.min
  )?.percent || 0;
  const promoDiscount = validPromo?.percent || 0;
  const totalDiscountPercent = couponDiscount + promoDiscount;
  const discountAmount = Math.floor((subtotal * totalDiscountPercent) / 100);

  const serviceFee = 2000;
  const tax = Math.floor(subtotal * 0.1);
  const total = subtotal + tax + serviceFee - discountAmount;

  const handleValidatePromo = () => {
    const formattedCode = promoCode.trim().toUpperCase();
    const found = manualPromoCodes.find((p) => p.code === formattedCode);
    if (found && subtotal >= found.min) {
      setValidPromo({ percent: found.percent });
      Alert.alert("Berhasil!", `Kode ${formattedCode} berhasil digunakan.`, [{ text: "OK" }]);
    } else {
      setValidPromo(null);
      Alert.alert("Gagal", "Kode tidak valid atau subtotal belum mencukupi.", [{ text: "OK" }]);
    }
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;

    cart.forEach((item) => {
      decreaseStock(item.id, item.quantity);
    });

    addOrder(cart, pickupTime, total); // ✅ Sertakan total
    clearCart();
    navigation.navigate("Waiting");
  };

  return (
    <View style={styles.container}>
      <Header
        title="Checkout"
        showBackButton
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView style={styles.scrollView}>
        <View style={styles.itemsContainer}>
          {cart.length > 0 ? (
            cart.map((item) => (
              <CheckoutItem
                key={item.id}
                name={item.name}
                price={item.price}
                quantity={item.quantity}
                imageUrl={item.image}
                onEdit={() => updateCartItem(item.id, item.quantity - 1)}
              />
            ))
          ) : (
            <Text style={styles.emptyText}>Your cart is empty</Text>
          )}
        </View>

        <View style={styles.timeSelectionContainer}>
          <Text style={styles.pickerLabel}>Pilih Waktu Pickup:</Text>
          <View style={styles.buttonContainer}>
            {timeOptions.map((time) => (
              <TouchableOpacity
                key={time}
                style={[styles.timeButton, pickupDelay === time && styles.selectedTimeButton]}
                onPress={() => setPickupDelay(time)}
              >
                <Text
                  style={[styles.timeButtonText, pickupDelay === time && styles.selectedTimeButtonText]}
                >
                  +{time} menit
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.pickupTimeDisplay}>
            <Text style={styles.pickupTimeLabel}>Estimasi Siap:</Text>
            <Text style={styles.pickupTimeValue}>{pickupTime}</Text>
          </View>
        </View>

        <PromoContainer
          subtotal={subtotal}
          selectedCoupon={selectedCoupon}
          setSelectedCoupon={setSelectedCoupon}
          promoCode={promoCode}
          setPromoCode={setPromoCode}
          onValidatePromo={handleValidatePromo}
        />

        <OrderSummary
          subtotal={subtotal}
          serviceFee={serviceFee}
          pickupTime={pickupTime}
          paymentMethod={selectedPayment}
          onPlaceOrder={handlePlaceOrder}
          isCartEmpty={cart.length === 0}
          discount={discountAmount}
          onPaymentChange={setSelectedPayment}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.background,
  },
  scrollView: {
    flex: 1,
  },
  itemsContainer: { padding: 16 },
  emptyText: {
    textAlign: "center",
    fontSize: 16,
    marginTop: 20,
    color: Color.abuMuda,
  },
  timeSelectionContainer: {
    padding: 16,
    backgroundColor: "white",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginHorizontal: 16,
    marginBottom: 16,
  },
  pickerLabel: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 8,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },
  timeButton: {
    padding: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Color.primary,
    marginBottom: 8,
    width: "30%",
    alignItems: "center",
  },
  selectedTimeButton: {
    backgroundColor: Color.primary,
  },
  timeButtonText: {
    fontSize: 14,
    color: Color.primary,
    fontWeight: "500",
  },
  selectedTimeButtonText: {
    color: "white",
  },
  pickupTimeDisplay: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  pickupTimeLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: Color.black,
  },
  pickupTimeValue: {
    fontSize: 14,
    color: Color.primary,
    fontWeight: "bold",
  },
});

export default Checkout;
