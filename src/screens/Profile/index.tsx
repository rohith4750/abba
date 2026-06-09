import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { User, MapPin, Heart, Package, Phone, LogOut, ChevronRight, Settings, ChefHat } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY } from '../../constants/theme';
import { Header } from '../../components/Header';
import { useStore } from '../../store/useStore';

export const ProfileScreen = () => {
  const navigation = useNavigation<any>();
  const { user, logout } = useStore();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout from the app?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => {
            logout();
            navigation.navigate('Login' as any);
          }
        }
      ]
    );
  };

  const handleSupport = () => {
    Alert.alert(
      'Customer Support',
      'Need help with your order? Reach out to Amma Chethi Ruchi kitchen support directly.',
      [
        { text: 'Call Kitchen', onPress: () => Linking.openURL('tel:+919876543210') },
        { text: 'WhatsApp Chat', onPress: () => Linking.openURL('whatsapp://send?phone=+919876543210') },
        { text: 'Close', style: 'cancel' }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Header title="My Profile" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* User Card */}
        <View style={styles.userCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.name?.charAt(0) || 'U'}</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user?.name || 'Guest User'}</Text>
            <Text style={styles.userPhone}>{user?.phone || 'No phone number'}</Text>
            {user?.email ? <Text style={styles.userEmail}>{user.email}</Text> : null}
          </View>
        </View>

        {/* Menu Section */}
        <View style={styles.menuCard}>
          <Text style={styles.menuTitle}>Merchant Partner Tools</Text>
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => navigation.navigate('KitchenDashboard')}
            activeOpacity={0.7}
          >
            <View style={styles.menuLeft}>
              <ChefHat size={20} color={COLORS.primary} />
              <Text style={styles.menuText}>Kitchen Dashboard</Text>
            </View>
            <ChevronRight size={18} color={COLORS.muted} />
          </TouchableOpacity>
        </View>

        {/* Menu Section */}
        <View style={styles.menuCard}>
          <Text style={styles.menuTitle}>Account Settings</Text>

          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => navigation.navigate('MyOrders' as any)}
            activeOpacity={0.7}
          >
            <View style={styles.menuLeft}>
              <Package size={20} color={COLORS.primary} />
              <Text style={styles.menuText}>Order History</Text>
            </View>
            <ChevronRight size={18} color={COLORS.muted} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => navigation.navigate('Wishlist' as any)}
            activeOpacity={0.7}
          >
            <View style={styles.menuLeft}>
              <Heart size={20} color={COLORS.primary} />
              <Text style={styles.menuText}>Wishlist</Text>
            </View>
            <ChevronRight size={18} color={COLORS.muted} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => navigation.navigate('AddressManagement' as any)}
            activeOpacity={0.7}
          >
            <View style={styles.menuLeft}>
              <MapPin size={20} color={COLORS.primary} />
              <Text style={styles.menuText}>Manage Addresses</Text>
            </View>
            <ChevronRight size={18} color={COLORS.muted} />
          </TouchableOpacity>
        </View>

        {/* Support & Preferences */}
        <View style={styles.menuCard}>
          <Text style={styles.menuTitle}>Help & Support</Text>

          <TouchableOpacity 
            style={styles.menuItem}
            onPress={handleSupport}
            activeOpacity={0.7}
          >
            <View style={styles.menuLeft}>
              <Phone size={20} color={COLORS.primary} />
              <Text style={styles.menuText}>Contact Kitchen Support</Text>
            </View>
            <ChevronRight size={18} color={COLORS.muted} />
          </TouchableOpacity>
        </View>

        {/* Version & Logout */}
        <View style={styles.footerSection}>
          <TouchableOpacity 
            style={styles.logoutBtn}
            onPress={handleLogout}
            activeOpacity={0.7}
          >
            <LogOut size={18} color={COLORS.error} />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>

          <Text style={styles.versionText}>Abba Emi Ruchi Andi v1.0.0 (Expo SDK 56)</Text>
          <Text style={styles.creditsText}>"Amma Chethi Ruchi... Mee Intiki"</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 80,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 2,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: 'bold',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  userPhone: {
    fontSize: 13,
    color: COLORS.muted,
    marginTop: 2,
  },
  userEmail: {
    fontSize: 13,
    color: COLORS.muted,
    marginTop: 2,
  },
  menuCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingVertical: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 2,
  },
  menuTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.muted,
    textTransform: 'uppercase',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.background,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.background,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuText: {
    fontSize: 14,
    color: COLORS.dark,
    fontWeight: '500',
  },
  footerSection: {
    alignItems: 'center',
    marginTop: 24,
    gap: 8,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: COLORS.error,
  },
  logoutText: {
    color: COLORS.error,
    fontSize: 14,
    fontWeight: 'bold',
  },
  versionText: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 16,
  },
  creditsText: {
    fontSize: 11,
    fontStyle: 'italic',
    color: COLORS.primary,
  },
});
export default ProfileScreen;
