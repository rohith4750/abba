import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Platform } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Check, PhoneCall, ChefHat, MapPin, Compass } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY } from '../../constants/theme';
import { Header } from '../../components/Header';
import { useStore } from '../../store/useStore';
import { OrderStatus } from '../../types';

export const OrderTrackingScreen = () => {
  const route = useRoute();
  const navigation = useNavigation<any>();
  const { orderId } = route.params as { orderId: string };
  const { orders, updateOrderStatus } = useStore();

  const order = orders.find((o) => o.id === orderId);

  // Auto progression system for visual mock/demo purposes
  useEffect(() => {
    if (!order) return;
    
    // Auto advance order state if PENDING
    if (order.status === 'PENDING') {
      const timer = setTimeout(() => {
        updateOrderStatus(orderId, 'ACCEPTED');
      }, 4000);
      return () => clearTimeout(timer);
    }
    if (order.status === 'ACCEPTED') {
      const timer = setTimeout(() => {
        updateOrderStatus(orderId, 'PREPARING');
      }, 4000);
      return () => clearTimeout(timer);
    }
    if (order.status === 'PREPARING') {
      const timer = setTimeout(() => {
        updateOrderStatus(orderId, 'PACKED');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [order?.status]);

  if (!order) {
    return (
      <View style={styles.container}>
        <Header showBack title="Track Order" />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Order not found.</Text>
        </View>
      </View>
    );
  }

  const steps: { label: string; status: OrderStatus; desc: string }[] = [
    { label: 'Confirmed', status: 'PENDING', desc: 'Order received by our kitchen' },
    { label: 'Accepted', status: 'ACCEPTED', desc: 'Amma is reviewing your order' },
    { label: 'Preparing', status: 'PREPARING', desc: 'Pickles and podis being freshly packed' },
    { label: 'Out for Delivery', status: 'DISPATCHED', desc: 'Rider is on the way to your doorstep' },
    { label: 'Delivered', status: 'DELIVERED', desc: 'Enjoy your authentic Telugu meal!' },
  ];

  // Helper to determine status rank
  const getStatusRank = (status: OrderStatus): number => {
    const ranks: Record<OrderStatus, number> = {
      'PENDING': 0,
      'ACCEPTED': 1,
      'PREPARING': 2,
      'PACKED': 2, // Packed is grouped under preparing for customer tracking simplification
      'DISPATCHED': 3,
      'DELIVERED': 4,
      'CANCELLED': -1,
    };
    return ranks[status];
  };

  const currentRank = getStatusRank(order.status);

  return (
    <View style={styles.container}>
      <Header showBack title={`Track order ${order.id}`} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Top Summary Banner */}
        <View style={styles.summaryCard}>
          <View style={styles.headerInfo}>
            <Text style={styles.etaTitle}>Estimated Delivery</Text>
            <Text style={styles.etaTime}>
              {order.status === 'DELIVERED' ? 'Delivered successfully' : 'Tomorrow by 6:00 PM'}
            </Text>
          </View>
          
          {order.notes ? (
            <View style={styles.kitchenNote}>
              <ChefHat size={18} color={COLORS.primary} />
              <View style={{ flex: 1 }}>
                <Text style={styles.noteTitle}>Chef's Note from Amma</Text>
                <Text style={styles.noteText}>"Preparing your order with fresh, handpicked spices!"</Text>
              </View>
            </View>
          ) : null}
        </View>

        {/* Vertical Progress Stepper */}
        <View style={styles.stepperCard}>
          <Text style={styles.cardTitle}>Live Status Timeline</Text>
          
          <View style={styles.timelineContainer}>
            {steps.map((step, index) => {
              const stepRank = getStatusRank(step.status);
              const isCompleted = currentRank > stepRank && order.status !== 'CANCELLED';
              const isActive = currentRank === stepRank && order.status !== 'CANCELLED';
              const isUpcoming = currentRank < stepRank || order.status === 'CANCELLED';
              
              return (
                <View key={index} style={styles.timelineRow}>
                  {/* Circle Indicator */}
                  <View style={styles.indicatorContainer}>
                    <View style={[
                      styles.circle,
                      isCompleted && styles.circleCompleted,
                      isActive && styles.circleActive,
                      isUpcoming && styles.circleUpcoming
                    ]}>
                      {isCompleted ? (
                        <Check size={14} color={COLORS.white} strokeWidth={3} />
                      ) : isActive ? (
                        <View style={styles.activeInnerPulse} />
                      ) : null}
                    </View>
                    
                    {/* Connecting Line (drawn below circle except for last step) */}
                    {index < steps.length - 1 && (
                      <View style={[
                        styles.line,
                        currentRank > stepRank ? styles.lineSolid : styles.lineDashed
                      ]} />
                    )}
                  </View>

                  {/* Step Description */}
                  <View style={styles.stepInfo}>
                    <Text style={[
                      styles.stepLabel,
                      isActive && styles.stepLabelActive,
                      isCompleted && styles.stepLabelCompleted
                    ]}>
                      {step.label}
                    </Text>
                    <Text style={styles.stepDesc}>{step.desc}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* Address Card */}
        <View style={styles.addressCard}>
          <View style={styles.cardHeader}>
            <MapPin size={18} color={COLORS.primary} />
            <Text style={styles.cardTitleInline}>Delivery Address</Text>
          </View>
          <Text style={styles.addressLabel}>{order.addressDetails.label}</Text>
          <Text style={styles.addressText}>
            {order.addressDetails.line1}, {order.addressDetails.line2 ? `${order.addressDetails.line2}, ` : ''}
            {order.addressDetails.city}, {order.addressDetails.state} - {order.addressDetails.pincode}
          </Text>
        </View>
      </ScrollView>

      {/* Floating Action Button for support */}
      <TouchableOpacity 
        style={styles.supportFab}
        onPress={() => navigation.navigate('Profile' as any)}
        activeOpacity={0.8}
      >
        <PhoneCall size={20} color={COLORS.white} />
        <Text style={styles.supportFabText}>Help & Support</Text>
      </TouchableOpacity>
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
    paddingBottom: 100,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  errorText: {
    fontSize: 15,
    color: COLORS.muted,
  },
  summaryCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  headerInfo: {
    marginBottom: 12,
  },
  etaTitle: {
    fontSize: 12,
    color: COLORS.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  etaTime: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: 4,
  },
  kitchenNote: {
    flexDirection: 'row',
    backgroundColor: '#FFF8F0',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 8,
    alignItems: 'center',
  },
  noteTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  noteText: {
    fontSize: 12,
    color: COLORS.muted,
    fontStyle: 'italic',
    marginTop: 2,
  },
  stepperCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 16,
  },
  cardTitleInline: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  timelineContainer: {
    paddingLeft: 8,
  },
  timelineRow: {
    flexDirection: 'row',
    minHeight: 64,
  },
  indicatorContainer: {
    alignItems: 'center',
    marginRight: 16,
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    zIndex: 2,
  },
  circleCompleted: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  circleActive: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.primary,
  },
  activeInnerPulse: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },
  circleUpcoming: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
  },
  line: {
    width: 2,
    flex: 1,
    marginVertical: 4,
    zIndex: 1,
  },
  lineSolid: {
    backgroundColor: COLORS.success,
  },
  lineDashed: {
    backgroundColor: COLORS.border,
  },
  stepInfo: {
    flex: 1,
    paddingTop: 2,
  },
  stepLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.muted,
  },
  stepLabelActive: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  stepLabelCompleted: {
    color: COLORS.dark,
  },
  stepDesc: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 2,
  },
  addressCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  addressLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 4,
  },
  addressText: {
    fontSize: 12,
    color: COLORS.muted,
    lineHeight: 18,
  },
  supportFab: {
    position: 'absolute',
    bottom: 24,
    right: 16,
    left: 16,
    backgroundColor: COLORS.primary,
    height: 48,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  supportFabText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
  },
});
export default OrderTrackingScreen;
