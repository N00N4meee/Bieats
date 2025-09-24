import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AvailCanteen from "./App/Screens/AvailCanteen/AvailableCanteen";
import CanteenOption from "./App/Screens/CanteenOption/CanteenOption";
import CanteenMenu from "./App/Screens/CanteenMenu/CanteenMenu";
import Checkout from "./App/Screens/Checkout/Checkout";
import LoginSelection from "./App/Screens/LoginSelection/LoginSelection";
import Login from "./App/Screens/Login/LoginScreen";
import Register from "./App/Screens/Register/RegisterScreen";
import Home from "./App/Screens/Home/HomeScreen";
import Profile from "./App/Screens/Profile/ProfileScreen";
import History from "./App/Screens/History/HistoryPage";
import Promo from "./App/Screens/Promo/PromoPage";
import Menu from "./App/Screens/Menu/Menu";
import MenuDetails from "./App/Screens/MenuDetails/MenuItemDetails";
import Waiting from "./App/Screens/Waiting/Waiting";
import BottomNavigation from "./App/Screens/HeadbarNavbar/BottomNavigation";
import CanteenLoginScreen from "./App/Screens/CanteenLogin/CanteenLoginScreen"; // ⬅️ Tambahan
import { CartProvider } from "./App/data/CartContext";
import { MenuProvider } from "./App/data/MenuContext";
import { OrderProvider } from "./App/data/OrderContext";
import { UserProvider } from "./App/data/UserContext";
import { CanteenProvider } from "./App/data/CanteenContext"; // ⬅️ Tambahan
import { enableScreens } from "react-native-screens";

enableScreens();

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <UserProvider>
      <CanteenProvider>
        <MenuProvider>
          <CartProvider>
            <OrderProvider>
              <NavigationContainer>
                <Stack.Navigator initialRouteName="LoginSelection">
                  <Stack.Screen
                    name="LoginSelection"
                    component={LoginSelection}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="Login"
                    component={Login}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="CanteenLogin"
                    component={CanteenLoginScreen} // ⬅️ Tambahan
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="Register"
                    component={Register}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="Home"
                    component={Home}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="Profile"
                    component={Profile}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="History"
                    component={History}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="Promo"
                    component={Promo}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="AvailCanteen"
                    component={AvailCanteen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="CanteenOption"
                    component={CanteenOption}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="CanteenMenu"
                    component={CanteenMenu}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="Checkout"
                    component={Checkout}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="Menu"
                    component={Menu}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="MenuItemDetails"
                    component={MenuDetails}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="Waiting"
                    component={Waiting}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="BottomTabs"
                    component={BottomNavigation}
                    options={{ headerShown: false }}
                  />
                </Stack.Navigator>
              </NavigationContainer>
            </OrderProvider>
          </CartProvider>
        </MenuProvider>
      </CanteenProvider>
    </UserProvider>
  );
}
