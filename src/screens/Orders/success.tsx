import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { CheckCircle2, ChevronRight, ShoppingBag } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY } from '../../constants/theme';

export const OrderSuccessScreen = () => {
  const route = useRoute();
  const navigation = useNavigation<any>();
  const { orderId } = route.params as { orderId: string };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Celebratory Icon */}
        <View style={styles.iconContainer}>
          <CheckCircle2 size={80} color={COLORS.success} fill="#E8F5EE" strokeWidth={1.5} />
        </View>

        <Text style={styles.congratsTitle}>Order Placed Successfully!</Text>
        <Text style={styles.congratsSubtitle}>
          Thank you for ordering traditional Telugu homemade delicacies from our kitchen.
        </Text>

        {/* Order Details Card */}
        <View style={styles.orderCard}>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Order ID</Text>
            <Text style={styles.value}>{orderId}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.detailRow}>
            <Text style={styles.label}>Estimated Delivery</Text>
            <Text style={[styles.value, { color: COLORS.primary }]}>Tomorrow, by 6:00 PM</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.detailRow}>
            <Text style={styles.label}>Payment Status</Text>
            <Text style={[styles.value, { color: COLORS.success }]}>Success</Text>
          </View>
        </View>

        {/* Actions */}
        <TouchableOpacity 
          style={styles.trackBtn}
          onPress={() => navigation.navigate('OrderTracking' as any, { orderId })}
          activeOpacity={0.8}
        >
          <Text style={styles.trackBtnText}>Track Order</Text>
          <ChevronRight size={18} color={COLORS.white} />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.homeBtn}
          onPress={() => navigation.navigate('Home' as any)}
          activeOpacity={0.7}
        >
          <ShoppingBag size={18} color={COLORS.primary} />
          <Text style={styles.homeBtnText}>Continue Shopping</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  iconContainer: {
    marginBottom: 24,
  },
  congratsTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.dark,
    textAlign: 'center',
    marginBottom: 8,
  },
  congratsSubtitle: {
    fontSize: 14,
    color: COLORS.muted,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 16,
    marginBottom: 32,
  },
  orderCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 2,
    marginBottom: 32,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  label: {
    fontSize: 13,
    color: COLORS.muted,
  },
  value: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  trackBtn: {
    width: '100%',
    backgroundColor: COLORS.primary,
    height: 48,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  trackBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  homeBtn: {
    width: '100%',
    height: 48,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  homeBtnText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
export default OrderSuccessScreen;
