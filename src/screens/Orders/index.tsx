import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Package, ChevronRight, RefreshCw } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY } from '../../constants/theme';
import { Header } from '../../components/Header';
import { useStore } from '../../store/useStore';
import { OrderStatus } from '../../types';

export const MyOrdersScreen = () => {
  const navigation = useNavigation<any>();
  const { orders } = useStore();

  const getStatusStyle = (status: OrderStatus) => {
    switch (status) {
      case 'PENDING':
        return { bg: COLORS.pendingBg, text: COLORS.pendingText };
      case 'ACCEPTED':
        return { bg: COLORS.confirmedBg, text: COLORS.confirmedText };
      case 'PREPARING':
        return { bg: COLORS.preparingBg, text: COLORS.preparingText };
      case 'PACKED':
        return { bg: COLORS.packedBg, text: COLORS.packedText };
      case 'DISPATCHED':
        return { bg: COLORS.dispatchBg, text: COLORS.dispatchText };
      case 'DELIVERED':
        return { bg: COLORS.deliveredBg, text: COLORS.deliveredText };
      case 'CANCELLED':
        return { bg: COLORS.cancelledBg, text: COLORS.cancelledText };
      default:
        return { bg: COLORS.lightGray, text: COLORS.muted };
    }
  };

  const formatDate = (dateString: string) => {
    const d = new Date(dateString);
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (orders.length === 0) {
    return (
      <View style={styles.container}>
        <Header title="My Orders" />
        <View style={styles.emptyState}>
          <Package size={64} color={COLORS.muted} strokeWidth={1} />
          <Text style={styles.emptyTitle}>No Orders Yet</Text>
          <Text style={styles.emptySubtitle}>You haven't ordered any delicious foods yet.</Text>
          <TouchableOpacity 
            style={styles.orderNowBtn}
            onPress={() => navigation.navigate('Home' as any)}
            activeOpacity={0.8}
          >
            <Text style={styles.orderNowText}>Order Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="My Orders" />

      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const statusStyle = getStatusStyle(item.status);
          return (
            <View style={styles.orderCard}>
              {/* Order Header */}
              <View style={styles.orderHeader}>
                <View>
                  <Text style={styles.orderId}>{item.id}</Text>
                  <Text style={styles.orderDate}>{formatDate(item.createdAt)}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
                  <Text style={[styles.statusText, { color: statusStyle.text }]}>{item.status}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              {/* Items Breakdown */}
              <View style={styles.itemsBlock}>
                {item.items.map((orderItem) => (
                  <View {...{ key: orderItem.id } as any}>
                    <Text style={styles.itemRowText} numberOfLines={1}>
                      • {orderItem.productName} ({orderItem.weight}) x{orderItem.quantity}
                    </Text>
                  </View>
                ))}
              </View>

              <View style={styles.divider} />

              {/* Footer */}
              <View style={styles.orderFooter}>
                <Text style={styles.totalLabel}>
                  Total Paid: <Text style={styles.totalValue}>₹{item.totalAmount}</Text>
                </Text>

                <TouchableOpacity
                  style={styles.trackBtn}
                  onPress={() => navigation.navigate('OrderTracking' as any, { orderId: item.id })}
                  activeOpacity={0.7}
                >
                  <Text style={styles.trackBtnText}>Track Status</Text>
                  <ChevronRight size={14} color={COLORS.primary} />
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    padding: 16,
    paddingBottom: 80,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    marginTop: 80,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: COLORS.muted,
    textAlign: 'center',
    marginBottom: 24,
  },
  orderNowBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  orderNowText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
  },
  orderCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 2,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderId: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  orderDate: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 12,
  },
  itemsBlock: {
    gap: 4,
  },
  itemRowText: {
    fontSize: 13,
    color: COLORS.muted,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 13,
    color: COLORS.muted,
  },
  totalValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  trackBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingVertical: 4,
  },
  trackBtnText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
});
export default MyOrdersScreen;
