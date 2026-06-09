import React from 'react';
import { StyleSheet, Text, View, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home as HomeIcon, Grid, Package, Heart, User } from 'lucide-react-native';

import { COLORS } from '../constants/theme';

// Import Screens
import SplashScreen from '../screens/Splash';
import OTPLoginScreen from '../screens/Authentication';
import HomeScreen from '../screens/Home';
import CategoriesScreen from '../screens/Categories';
import ProductDetailsScreen from '../screens/Product';
import CartScreen from '../screens/Cart';
import CheckoutScreen from '../screens/Checkout';
import OrderSuccessScreen from '../screens/Orders/success';
import MyOrdersScreen from '../screens/Orders';
import OrderTrackingScreen from '../screens/Orders/tracking';
import WishlistScreen from '../screens/Profile/wishlist';
import ProfileScreen from '../screens/Profile';
import AddressManagementScreen from '../screens/Profile/addresses';
import KitchenDashboard from '../screens/Kitchen';

// Types for Navigation
export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  MainTabs: undefined;
  ProductDetails: { productId: string };
  Cart: undefined;
  Checkout: undefined;
  OrderSuccess: { orderId: string };
  OrderTracking: { orderId: string };
  AddressManagement: undefined;
  Wishlist: undefined;
  MyOrders: undefined;
  KitchenDashboard: undefined;
};

export type TabParamList = {
  HomeTab: undefined;
  CategoriesTab: undefined;
  OrdersTab: undefined;
  WishlistTab: undefined;
  ProfileTab: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

// Custom Tab Bar Design
const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.muted,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
          height: Platform.OS === 'ios' ? 88 : 64,
          paddingBottom: Platform.OS === 'ios' ? 28 : 10,
          paddingTop: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -3 },
          shadowOpacity: 0.04,
          shadowRadius: 6,
          elevation: 8,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          marginTop: 2,
        },
        tabBarIcon: ({ color, focused, size }) => {
          const iconSize = 22;
          switch (route.name) {
            case 'HomeTab':
              return <HomeIcon size={iconSize} color={color} strokeWidth={focused ? 2.5 : 2} />;
            case 'CategoriesTab':
              return <Grid size={iconSize} color={color} strokeWidth={focused ? 2.5 : 2} />;
            case 'OrdersTab':
              return <Package size={iconSize} color={color} strokeWidth={focused ? 2.5 : 2} />;
            case 'WishlistTab':
              return <Heart size={iconSize} color={color} strokeWidth={focused ? 2.5 : 2} />;
            case 'ProfileTab':
              return <User size={iconSize} color={color} strokeWidth={focused ? 2.5 : 2} />;
            default:
              return null;
          }
        },
      })}
      children={
        <>
          <Tab.Screen 
            name="HomeTab" 
            component={HomeScreen} 
            options={{ tabBarLabel: 'Home' }} 
          />
          <Tab.Screen 
            name="CategoriesTab" 
            component={CategoriesScreen} 
            options={{ tabBarLabel: 'Categories' }} 
          />
          <Tab.Screen 
            name="OrdersTab" 
            component={MyOrdersScreen} 
            options={{ tabBarLabel: 'Orders' }} 
          />
          <Tab.Screen 
            name="WishlistTab" 
            component={WishlistScreen} 
            options={{ tabBarLabel: 'Wishlist' }} 
          />
          <Tab.Screen 
            name="ProfileTab" 
            component={ProfileScreen} 
            options={{ tabBarLabel: 'Profile' }} 
          />
        </>
      }
    />
  );
};

export const AppNavigator = () => {
  return (
    <NavigationContainer
      children={
        <Stack.Navigator
          initialRouteName="Splash"
          screenOptions={{
            headerShown: false,
            cardStyle: { backgroundColor: COLORS.background },
            gestureEnabled: true,
          }}
          children={
            <>
              <Stack.Screen name="Splash" component={SplashScreen} />
              <Stack.Screen name="Login" component={OTPLoginScreen} />
              <Stack.Screen name="MainTabs" component={MainTabs} />
              <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
              <Stack.Screen name="Cart" component={CartScreen} />
              <Stack.Screen name="Checkout" component={CheckoutScreen} />
              <Stack.Screen name="OrderSuccess" component={OrderSuccessScreen} />
              <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} />
              <Stack.Screen name="AddressManagement" component={AddressManagementScreen} />
              <Stack.Screen name="Wishlist" component={WishlistScreen} />
              <Stack.Screen name="MyOrders" component={MyOrdersScreen} />
              <Stack.Screen name="KitchenDashboard" component={KitchenDashboard} />
            </>
          }
        />
      }
    />
  );
};
export default AppNavigator;
