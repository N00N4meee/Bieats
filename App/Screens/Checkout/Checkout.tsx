import * as React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Platform,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import CheckoutItem from "./CheckoutItem";
import OrderSummary from "./OrderSummary";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "../CartContext/CartContext";
import { useOrders } from "../OrderContext/OrderContext";
import { useMenu } from "../MenuContext/MenuContext";
import Color from "../../config/color";

type RootStackParamList = {
  Home: undefined;
  Menu: undefined;
  Checkout: undefined;
  Waiting: undefined;
  CanteenMenu: undefined;
  IncomingOrders: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "Checkout">;

const timeOptions = [20, 25, 30, 35, 40, 45, 50, 55, 60];

const Checkout = () => {
  const navigation = useNavigation<NavigationProp>();
  const { cart, clearCart, updateCartItem } = useCart();
  const { addOrder } = useOrders();
  const { decreaseStock } = useMenu();

  const [selectedPayment, setSelectedPayment] = React.useState("bipay");
  const [pickupDelay, setPickupDelay] = React.useState(20);
  const [pickupTime, setPickupTime] = React.useState("");

  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);
  const intervalRef = React.useRef<NodeJS.Timeout | null>(null);

  // Sync pickup time dengan waktu sistem (pergantian menit)
  React.useEffect(() => {
    const updatePickupTime = () => {
      setPickupTime(
        new Date(Date.now() + pickupDelay * 60000).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };

    updatePickupTime(); // update langsung saat mount atau pickupDelay berubah

    const now = new Date();
    const msUntilNextMinute =
      60000 - (now.getSeconds() * 1000 + now.getMilliseconds());

    timeoutRef.current = setTimeout(() => {
      updatePickupTime(); // update di awal menit berikutnya
      intervalRef.current = setInterval(updatePickupTime, 60000); // update setiap menit
    }, msUntilNextMinute);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [pickupDelay]);

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;

    cart.forEach((item) => {
      decreaseStock(item.id, item.quantity);
    });

    addOrder(cart, pickupTime);
    clearCart();
    navigation.navigate("Waiting");
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backButton}
      >
        <Ionicons name="arrow-back" size={24} color="white" />
      </TouchableOpacity>
      <View style={styles.header}>
        <Text style={styles.headerText}>Checkout</Text>
      </View>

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
                style={[
                  styles.timeButton,
                  pickupDelay === time && styles.selectedTimeButton,
                ]}
                onPress={() => setPickupDelay(time)}
              >
                <Text
                  style={[
                    styles.timeButtonText,
                    pickupDelay === time && styles.selectedTimeButtonText,
                  ]}
                >
                  +{time} menit
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <OrderSummary
          subtotal={cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          )}
          serviceFee={2000}
          total={
            cart.reduce((sum, item) => sum + item.price * item.quantity, 0) +
            2000
          }
          pickupTime={pickupTime}
          paymentMethod={selectedPayment}
          onPaymentChange={setSelectedPayment}
          onPlaceOrder={handlePlaceOrder}
          isCartEmpty={cart.length === 0}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  backButton: {
    position: "absolute",
    top: Platform.OS === "android" ? (StatusBar.currentHeight ?? 0) + 10 : 20,
    left: 10,
    padding: 10,
    zIndex: 10,
  },
  header: {
    paddingTop:
      Platform.OS === "android" ? (StatusBar.currentHeight ?? 0) + 20 : 0,
    backgroundColor: Color.primary,
    padding: 20,
    alignItems: "center",
  },
  headerText: {
    fontSize: 20,
    fontWeight: "bold",
    color: Color.white,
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
    borderColor: Color.blue,
    marginBottom: 8,
    width: "30%",
    alignItems: "center",
  },
  selectedTimeButton: {
    backgroundColor: Color.abu,
  },
  timeButtonText: {
    fontSize: 14,
    color: Color.blue,
    fontWeight: "500",
  },
  selectedTimeButtonText: {
    color: "white",
  },
});

export default Checkout;
