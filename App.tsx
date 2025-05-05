import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AvailCanteen from "./App/Screens/AvailCanteen/AvailableCanteen";
import CanteenOption from "./App/Screens/CanteenOption/CanteenOption";
import CanteenMenu from "./App/Screens/CanteenMenu/CanteenMenu";
import Checkout from "./App/Screens/Checkout/Checkout";
import Login from "./App/Screens/Login/Login";
import Menu from "./App/Screens/Menu/Menu";
import MenuDetails from "./App/Screens/MenuDetails/MenuItemDetails";
import Waiting from "./App/Screens/Waiting/Waiting";
import { CartProvider } from "./App/Screens/CartContext/CartContext";
import { MenuProvider } from "./App/Screens/MenuContext/MenuContext";
import { OrderProvider } from "./App/Screens/OrderContext/OrderContext";
import { enableScreens } from "react-native-screens";
import BottomNavigation from "./App/Screens/BottomNavigation/BottomNavigation";

enableScreens();

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <MenuProvider>
      <CartProvider>
        <OrderProvider>
          <NavigationContainer>
            <Stack.Navigator initialRouteName="Login">
              <Stack.Screen
                name="Login"
                component={Login}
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
  );
}
