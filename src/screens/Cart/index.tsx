import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  Image, 
  TouchableOpacity, 
  SafeAreaView,
  Platform 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Trash2, Plus, Minus, ArrowRight, CalendarRange } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY } from '../../constants/theme';
import { Header } from '../../components/Header';
import { useStore } from '../../store/useStore';

export const CartScreen = () => {
  const navigation = useNavigation<any>();
  const { cart, products, updateCartQty, removeFromCart } = useStore();

  // Map cart items to include detailed info from products
  const cartItemsWithDetails = cart.map((cartItem) => {
    const product = products.find((p) => p.id === cartItem.productId);
    const variant = product?.variants.find((v) => v.id === cartItem.variantId);
    return {
      productId: cartItem.productId,
      variantId: cartItem.variantId,
      quantity: cartItem.quantity,
      product,
      variant,
    };
  }).filter(item => item.product && item.variant);

  const subtotal = cartItemsWithDetails.reduce((sum, item) => {
    return sum + (item.variant?.price || 0) * item.quantity;
  }, 0);

  const deliveryFee = subtotal > 500 || subtotal === 0 ? 0 : 40;
  const total = subtotal + deliveryFee;

  const handleCheckout = () => {
    navigation.navigate('Checkout' as any);
  };

  if (cartItemsWithDetails.length === 0) {
    return (
      <View style={styles.container}>
        <Header title="My Cart" />
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyEmoji}>🍳</Text>
          <Text style={styles.emptyTitle}>Your Cart is Empty</Text>
          <Text style={styles.emptySubtitle}>No homemade pickles, sweets, or podis added yet!</Text>
          <TouchableOpacity 
            style={styles.exploreButton}
            onPress={() => navigation.navigate('Home' as any)}
            activeOpacity={0.8}
          >
            <Text style={styles.exploreButtonText}>Start Exploring</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="My Cart" />

      {/* Delivery Estimate Banner */}
      <View style={styles.estimateBanner}>
        <CalendarRange size={18} color={COLORS.primary} />
        <Text style={styles.estimateText}>
          Estimated Delivery: <Text style={{ fontWeight: 'bold' }}>Tomorrow, by 6:00 PM</Text>
        </Text>
      </View>

      <FlatList
        data={cartItemsWithDetails}
        keyExtractor={(item) => `${item.productId}-${item.variantId}`}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          if (!item.product || !item.variant) return null;
          return (
            <View style={styles.itemRow}>
              <Image source={{ uri: item.product.images[0] }} style={styles.thumbnail} />
              
              <View style={styles.itemInfo}>
                <Text style={styles.itemName} numberOfLines={1}>{item.product.name}</Text>
                <Text style={styles.itemWeight}>Weight: {item.variant.weight}</Text>
                <Text style={styles.itemPrice}>₹{item.variant.price} each</Text>
              </View>

              <View style={styles.actionContainer}>
                {/* Remove */}
                <TouchableOpacity 
                  onPress={() => removeFromCart(item.productId, item.variantId)}
                  style={styles.removeBtn}
                  activeOpacity={0.7}
                >
                  <Trash2 size={16} color={COLORS.error} />
                </TouchableOpacity>

                {/* Stepper */}
                <View style={styles.stepper}>
                  <TouchableOpacity 
                    onPress={() => updateCartQty(item.productId, item.variantId, item.quantity - 1)}
                    style={styles.stepperAction}
                    activeOpacity={0.7}
                  >
                    <Minus size={12} color={COLORS.primary} strokeWidth={2.5} />
                  </TouchableOpacity>
                  <Text style={styles.stepperVal}>{item.quantity}</Text>
                  <TouchableOpacity 
                    onPress={() => updateCartQty(item.productId, item.variantId, item.quantity + 1)}
                    style={styles.stepperAction}
                    activeOpacity={0.7}
                  >
                    <Plus size={12} color={COLORS.primary} strokeWidth={2.5} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        }}
        ListFooterComponent={
          <View style={styles.billContainer}>
            <Text style={styles.billTitle}>Bill Details</Text>
            
            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Subtotal</Text>
              <Text style={styles.billVal}>₹{subtotal}</Text>
            </View>

            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Delivery Fee</Text>
              <Text style={styles.billVal}>
                {deliveryFee === 0 ? <Text style={styles.freeText}>FREE</Text> : `₹${deliveryFee}`}
              </Text>
            </View>
            
            {deliveryFee > 0 && (
              <Text style={styles.deliveryPromo}>Add ₹{500 - subtotal} more for Free Delivery!</Text>
            )}

            <View style={styles.divider} />

            <View style={styles.billRow}>
              <Text style={[styles.billLabel, { fontWeight: 'bold', fontSize: 16 }]}>To Pay</Text>
              <Text style={[styles.billVal, { fontWeight: 'bold', color: COLORS.primary, fontSize: 18 }]}>₹{total}</Text>
            </View>
          </View>
        }
      />

      {/* Sticky Bottom Bar */}
      <View style={styles.bottomStickyBar}>
        <View style={styles.totalBlock}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalVal}>₹{total}</Text>
        </View>

        <TouchableOpacity 
          style={styles.checkoutBtn}
          onPress={handleCheckout}
          activeOpacity={0.8}
        >
          <Text style={styles.checkoutText}>Proceed to Checkout</Text>
          <ArrowRight size={18} color={COLORS.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  estimateBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.preparingBg,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  estimateText: {
    fontSize: 13,
    color: COLORS.preparingText,
  },
  listContent: {
    padding: 16,
    paddingBottom: 120,
  },
  itemRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 1,
  },
  thumbnail: {
    width: 64,
    height: 64,
    borderRadius: 8,
    backgroundColor: COLORS.lightGray,
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  itemWeight: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 2,
  },
  itemPrice: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: 4,
  },
  actionContainer: {
    alignItems: 'flex-end',
    gap: 12,
  },
  removeBtn: {
    padding: 4,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    height: 28,
    paddingHorizontal: 4,
  },
  stepperAction: {
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperVal: {
    width: 20,
    textAlign: 'center',
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  billContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  billTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 12,
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  billLabel: {
    fontSize: 14,
    color: COLORS.muted,
  },
  billVal: {
    fontSize: 14,
    color: COLORS.dark,
    fontWeight: '500',
  },
  freeText: {
    color: COLORS.success,
    fontWeight: 'bold',
  },
  deliveryPromo: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '500',
    marginTop: -4,
    marginBottom: 8,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    marginTop: 80,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: COLORS.muted,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  exploreButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  exploreButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
  },
  bottomStickyBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    padding: 16,
    paddingBottom: Platform.OS === 'ios' ? 24 : 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  totalBlock: {
    justifyContent: 'center',
  },
  totalLabel: {
    fontSize: 12,
    color: COLORS.muted,
  },
  totalVal: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  checkoutBtn: {
    flex: 1,
    backgroundColor: COLORS.primary,
    height: 48,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  checkoutText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
  },
});
export default CartScreen;
