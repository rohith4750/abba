import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView, 
  Platform,
  Alert,
  TextInput
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ShieldCheck, Plus, CreditCard, Wallet, Truck, ChevronDown, ChevronUp } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY } from '../../constants/theme';
import { Header } from '../../components/Header';
import { useStore } from '../../store/useStore';

export const CheckoutScreen = () => {
  const navigation = useNavigation<any>();
  const { cart, products, addresses, addOrder, clearCart } = useStore();

  const [selectedAddressId, setSelectedAddressId] = useState(
    addresses.find(a => a.isDefault)?.id || addresses[0]?.id || ''
  );
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'WALLET' | 'COD'>('UPI');
  const [notes, setNotes] = useState('');
  const [isSummaryExpanded, setIsSummaryExpanded] = useState(false);

  // Cart detail calculations
  const cartItemsWithDetails = cart.map((cartItem) => {
    const product = products.find((p) => p.id === cartItem.productId);
    const variant = product?.variants.find((v) => v.id === cartItem.variantId);
    return {
      productId: cartItem.productId,
      variantId: cartItem.variantId,
      quantity: cartItem.quantity,
      productName: product?.name || 'Traditional Delicacy',
      weight: variant?.weight || '250g',
      unitPrice: variant?.price || 0,
      subtotal: (variant?.price || 0) * cartItem.quantity,
    };
  });

  const subtotal = cartItemsWithDetails.reduce((sum, item) => sum + item.subtotal, 0);
  const deliveryFee = subtotal > 500 ? 0 : 40;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = () => {
    if (!selectedAddressId) {
      Alert.alert('Address Required', 'Please select or add a delivery address to proceed.');
      return;
    }

    const selectedAddress = addresses.find(a => a.id === selectedAddressId);
    if (!selectedAddress) return;

    const items = cartItemsWithDetails.map((item, idx) => ({
      id: `item_${idx}_${Date.now()}`,
      orderId: '', // populated by action
      variantId: item.variantId,
      productName: item.productName,
      weight: item.weight,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      subtotal: item.subtotal,
    }));

    // Place the order
    const createdOrder = addOrder({
      totalAmount: total,
      paymentMethod,
      paymentStatus: paymentMethod === 'COD' ? 'PENDING' : 'PAID',
      addressId: selectedAddressId,
      addressDetails: selectedAddress,
      notes,
      items,
    });

    // Clear cart and go to Success
    clearCart();
    navigation.navigate('OrderSuccess' as any, { orderId: createdOrder.id });
  };

  return (
    <View style={styles.container}>
      <Header showBack title="Secure Checkout" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Step 1: Address Manager */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>1. Delivery Address</Text>
            <TouchableOpacity 
              onPress={() => navigation.navigate('AddressManagement' as any)}
              activeOpacity={0.7}
              style={styles.addAddressLink}
            >
              <Plus size={16} color={COLORS.primary} />
              <Text style={styles.addAddressLinkText}>Manage</Text>
            </TouchableOpacity>
          </View>

          {addresses.length === 0 ? (
            <TouchableOpacity 
              style={styles.noAddressCard}
              onPress={() => navigation.navigate('AddressManagement' as any)}
            >
              <Text style={styles.noAddressText}>No saved addresses. Tap to add one.</Text>
            </TouchableOpacity>
          ) : (
            addresses.map((addr) => {
              const isSelected = selectedAddressId === addr.id;
              return (
                <TouchableOpacity
                  key={addr.id}
                  style={[styles.addressItem, isSelected && styles.addressItemSelected]}
                  onPress={() => setSelectedAddressId(addr.id)}
                  activeOpacity={0.8}
                >
                  <View style={styles.radioContainer}>
                    <View style={[styles.radioButton, isSelected && styles.radioButtonSelected]}>
                      {isSelected && <View style={styles.radioButtonInner} />}
                    </View>
                  </View>
                  <View style={styles.addressInfo}>
                    <View style={styles.addressLabelRow}>
                      <Text style={styles.addressLabel}>{addr.label}</Text>
                      {addr.isDefault && <Text style={styles.defaultTag}>Default</Text>}
                    </View>
                    <Text style={styles.addressText}>
                      {addr.line1}, {addr.line2 ? `${addr.line2}, ` : ''}{addr.city}, {addr.state} - {addr.pincode}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </View>

        {/* Step 2: Payment Method */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>2. Payment Method</Text>
          
          <TouchableOpacity
            style={[styles.paymentItem, paymentMethod === 'UPI' && styles.paymentItemSelected]}
            onPress={() => setPaymentMethod('UPI')}
            activeOpacity={0.8}
          >
            <CreditCard size={20} color={paymentMethod === 'UPI' ? COLORS.primary : COLORS.muted} />
            <Text style={[styles.paymentText, paymentMethod === 'UPI' && styles.paymentTextSelected]}>
              Pay via UPI (PhonePe / GooglePay)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.paymentItem, paymentMethod === 'WALLET' && styles.paymentItemSelected]}
            onPress={() => setPaymentMethod('WALLET')}
            activeOpacity={0.8}
          >
            <Wallet size={20} color={paymentMethod === 'WALLET' ? COLORS.primary : COLORS.muted} />
            <Text style={[styles.paymentText, paymentMethod === 'WALLET' && styles.paymentTextSelected]}>
              Online Wallet / Netbanking
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.paymentItem, paymentMethod === 'COD' && styles.paymentItemSelected]}
            onPress={() => setPaymentMethod('COD')}
            activeOpacity={0.8}
          >
            <Truck size={20} color={paymentMethod === 'COD' ? COLORS.primary : COLORS.muted} />
            <Text style={[styles.paymentText, paymentMethod === 'COD' && styles.paymentTextSelected]}>
              Cash on Delivery (COD)
            </Text>
          </TouchableOpacity>
        </View>

        {/* Notes / Instructions */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Delivery Instructions (Optional)</Text>
          <TextInput
            style={styles.notesInput}
            placeholder="e.g. Leave at security, Ring bell, Fresh spices please"
            placeholderTextColor={COLORS.muted}
            multiline
            numberOfLines={3}
            value={notes}
            onChangeText={setNotes}
          />
        </View>

        {/* Order Summary Accordion */}
        <View style={styles.sectionCard}>
          <TouchableOpacity 
            style={styles.summaryAccordionHeader}
            onPress={() => setIsSummaryExpanded(!isSummaryExpanded)}
            activeOpacity={0.7}
          >
            <Text style={styles.sectionTitle}>Order Items ({cartItemsWithDetails.length})</Text>
            {isSummaryExpanded ? <ChevronUp size={20} color={COLORS.dark} /> : <ChevronDown size={20} color={COLORS.dark} />}
          </TouchableOpacity>

          {isSummaryExpanded && (
            <View style={styles.summaryItemsList}>
              {cartItemsWithDetails.map((item, idx) => (
                <View key={idx} style={styles.summaryItemRow}>
                  <Text style={styles.summaryItemName} numberOfLines={1}>
                    {item.productName} ({item.weight}) <Text style={{color: COLORS.muted}}>x{item.quantity}</Text>
                  </Text>
                  <Text style={styles.summaryItemPrice}>₹{item.subtotal}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.summaryTotals}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Subtotal</Text>
              <Text style={styles.totalValue}>₹{subtotal}</Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Delivery Fee</Text>
              <Text style={styles.totalValue}>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.totalRow}>
              <Text style={[styles.totalLabel, { fontWeight: 'bold', color: COLORS.dark }]}>Grand Total</Text>
              <Text style={[styles.totalValue, { fontWeight: 'bold', color: COLORS.primary, fontSize: 18 }]}>₹{total}</Text>
            </View>
          </View>
        </View>

        {/* Trust Signals */}
        <View style={styles.trustBanner}>
          <ShieldCheck size={18} color={COLORS.success} />
          <Text style={styles.trustText}>100% Secure Checkout. Quality Guarantee.</Text>
        </View>
      </ScrollView>

      {/* Place Order CTA */}
      <View style={styles.bottomStickyBar}>
        <TouchableOpacity 
          style={styles.placeOrderBtn}
          onPress={handlePlaceOrder}
          activeOpacity={0.8}
        >
          <Text style={styles.placeOrderText}>Place Order • ₹{total}</Text>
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
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  sectionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  addAddressLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  addAddressLinkText: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  noAddressCard: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  noAddressText: {
    color: COLORS.muted,
    fontSize: 13,
  },
  addressItem: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    backgroundColor: COLORS.background,
  },
  addressItemSelected: {
    borderColor: COLORS.primary,
    backgroundColor: '#FFFBF7',
  },
  radioContainer: {
    justifyContent: 'center',
    marginRight: 10,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonSelected: {
    borderColor: COLORS.primary,
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },
  addressInfo: {
    flex: 1,
  },
  addressLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  addressLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  defaultTag: {
    fontSize: 9,
    backgroundColor: COLORS.deliveredBg,
    color: COLORS.deliveredText,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    fontWeight: 'bold',
  },
  addressText: {
    fontSize: 12,
    color: COLORS.muted,
    lineHeight: 18,
  },
  paymentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 14,
    marginTop: 10,
    gap: 12,
    backgroundColor: COLORS.background,
  },
  paymentItemSelected: {
    borderColor: COLORS.primary,
    backgroundColor: '#FFFBF7',
  },
  paymentText: {
    fontSize: 13,
    color: COLORS.muted,
    fontWeight: '500',
  },
  paymentTextSelected: {
    color: COLORS.dark,
    fontWeight: 'bold',
  },
  notesInput: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 12,
    fontSize: 13,
    color: COLORS.dark,
    backgroundColor: COLORS.background,
    height: 64,
    textAlignVertical: 'top',
    marginTop: 8,
  },
  summaryAccordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryItemsList: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 12,
    marginTop: 12,
    gap: 8,
  },
  summaryItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryItemName: {
    fontSize: 13,
    color: COLORS.dark,
    flex: 1,
    marginRight: 10,
  },
  summaryItemPrice: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  summaryTotals: {
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 12,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  totalLabel: {
    fontSize: 13,
    color: COLORS.muted,
  },
  totalValue: {
    fontSize: 13,
    color: COLORS.dark,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 8,
  },
  trustBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginVertical: 16,
  },
  trustText: {
    fontSize: 12,
    color: COLORS.muted,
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
  },
  placeOrderBtn: {
    backgroundColor: COLORS.primary,
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeOrderText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
export default CheckoutScreen;
