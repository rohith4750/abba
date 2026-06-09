import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  TextInput, 
  Alert, 
  FlatList,
  Dimensions,
  Platform
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ChevronRight, ArrowLeft, Plus, ChefHat, ShoppingBag, TrendingUp, CheckCircle, XCircle } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY } from '../../constants/theme';
import { Header } from '../../components/Header';
import { useStore } from '../../store/useStore';
import { OrderStatus, Category, Product } from '../../types';

export const KitchenDashboard = () => {
  const navigation = useNavigation<any>();
  const { orders, products, categories, updateOrderStatus, cancelOrder } = useStore();

  const [activeTab, setActiveTab] = useState<'ORDERS' | 'ADD_ITEM' | 'MENU_LIST'>('ORDERS');

  // Add Item Form States
  const [newItemName, setNewItemName] = useState('');
  const [newItemTelugu, setNewItemTelugu] = useState('');
  const [newItemDesc, setNewItemDesc] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');
  const [newItemWeight, setNewItemWeight] = useState('250g');
  const [newItemCategory, setNewItemCategory] = useState('cat4'); // Default to Ready to Eat
  const [newItemIngredients, setNewItemIngredients] = useState('');

  // Local storage for dynamically added products
  const addProductToStore = useStore((state) => (newProduct: Product) => {
    state.products.push(newProduct);
  });

  const activeOrders = orders.filter(o => o.status !== 'DELIVERED' && o.status !== 'CANCELLED');
  const pastOrders = orders.filter(o => o.status === 'DELIVERED' || o.status === 'CANCELLED');

  const handleStatusTransition = (orderId: string, currentStatus: OrderStatus) => {
    let nextStatus: OrderStatus;
    switch (currentStatus) {
      case 'PENDING':
        nextStatus = 'ACCEPTED';
        break;
      case 'ACCEPTED':
        nextStatus = 'PREPARING';
        break;
      case 'PREPARING':
        nextStatus = 'PACKED';
        break;
      case 'PACKED':
        nextStatus = 'DISPATCHED';
        break;
      case 'DISPATCHED':
        nextStatus = 'DELIVERED';
        break;
      default:
        return;
    }
    updateOrderStatus(orderId, nextStatus);
    Alert.alert('Status Updated', `Order is now: ${nextStatus}`);
  };

  const handleAddItem = () => {
    if (!newItemName.trim() || !newItemPrice.trim()) {
      Alert.alert('Incomplete Fields', 'Please enter Name and Price.');
      return;
    }

    const priceNum = parseFloat(newItemPrice);
    if (isNaN(priceNum)) {
      Alert.alert('Invalid Price', 'Please enter a valid price.');
      return;
    }

    const fullItemName = newItemTelugu.trim() 
      ? `${newItemName.trim()} (${newItemTelugu.trim()})`
      : newItemName.trim();

    const newProdId = 'prod_' + Math.random().toString(36).substr(2, 9);
    const newProduct: Product = {
      id: newProdId,
      name: fullItemName,
      categoryId: newItemCategory,
      description: newItemDesc.trim() || 'Delicious freshly prepared homemade food.',
      images: ['https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=80'], // Default mock image
      ingredients: newItemIngredients.trim() || 'Traditional spices, Rice, Lentils, Oil.',
      isAvailable: true,
      createdAt: new Date().toISOString(),
      variants: [
        {
          id: `var_${newProdId}`,
          productId: newProdId,
          weight: newItemWeight,
          price: priceNum,
          mrp: priceNum + 30, // Mock higher MRP
          stock: 50,
          isDefault: true
        }
      ],
      reviews: []
    };

    addProductToStore(newProduct);
    
    // Reset Form
    setNewItemName('');
    setNewItemTelugu('');
    setNewItemDesc('');
    setNewItemPrice('');
    setNewItemIngredients('');
    
    Alert.alert('Success', `${fullItemName} added successfully to menu!`);
    setActiveTab('MENU_LIST');
  };

  return (
    <View style={styles.container}>
      {/* Header back to Customer view */}
      <Header 
        title="🍳 Kitchen Partner Panel" 
        showBack 
        onBackPress={() => navigation.navigate('MainTabs')}
      />

      {/* Tabs */}
      <View style={styles.tabBar}>
        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'ORDERS' && styles.tabButtonActive]}
          onPress={() => setActiveTab('ORDERS')}
        >
          <ChefHat size={16} color={activeTab === 'ORDERS' ? COLORS.primary : COLORS.muted} />
          <Text style={[styles.tabText, activeTab === 'ORDERS' && styles.tabTextActive]}>Active Orders ({activeOrders.length})</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'MENU_LIST' && styles.tabButtonActive]}
          onPress={() => setActiveTab('MENU_LIST')}
        >
          <ShoppingBag size={16} color={activeTab === 'MENU_LIST' ? COLORS.primary : COLORS.muted} />
          <Text style={[styles.tabText, activeTab === 'MENU_LIST' && styles.tabTextActive]}>Kitchen Menu</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'ADD_ITEM' && styles.tabButtonActive]}
          onPress={() => setActiveTab('ADD_ITEM')}
        >
          <Plus size={16} color={activeTab === 'ADD_ITEM' ? COLORS.primary : COLORS.muted} />
          <Text style={[styles.tabText, activeTab === 'ADD_ITEM' && styles.tabTextActive]}>Add Dish</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ACTIVE ORDERS TAB */}
        {activeTab === 'ORDERS' && (
          <View>
            <Text style={styles.sectionHeader}>Incoming Preparation Queue</Text>
            {activeOrders.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyEmoji}>💤</Text>
                <Text style={styles.emptyTitle}>Kitchen is quiet right now</Text>
                <Text style={styles.emptySubtitle}>No incoming orders to prepare.</Text>
              </View>
            ) : (
              activeOrders.map((order) => (
                <View {...{ key: order.id } as any} style={styles.orderCard}>
                  <View style={styles.orderCardHeader}>
                    <View>
                      <Text style={styles.orderId}>{order.id}</Text>
                      <Text style={styles.orderTime}>{new Date(order.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</Text>
                    </View>
                    <View style={styles.statusPill}>
                      <Text style={styles.statusPillText}>{order.status}</Text>
                    </View>
                  </View>

                  <View style={styles.divider} />

                  {/* Items List */}
                  <View style={styles.itemsBlock}>
                    {order.items.map((item) => (
                      <Text {...{ key: item.id } as any} style={styles.itemRow}>
                        • {item.productName} ({item.weight}) <Text style={{fontWeight: 'bold'}}>x{item.quantity}</Text>
                      </Text>
                    ))}
                  </View>

                  {order.notes ? (
                    <Text style={styles.chefInstructions}>📝 Instructions: "{order.notes}"</Text>
                  ) : null}

                  <View style={styles.divider} />

                  {/* Actions buttons */}
                  {order.status === 'PENDING' ? (
                    <View style={styles.actionsRow}>
                      <TouchableOpacity 
                        style={[styles.btn, styles.declineBtn]}
                        onPress={() => cancelOrder(order.id)}
                      >
                        <XCircle size={16} color={COLORS.error} />
                        <Text style={styles.declineText}>Decline</Text>
                      </TouchableOpacity>
                      <TouchableOpacity 
                        style={[styles.btn, styles.acceptBtn]}
                        onPress={() => handleStatusTransition(order.id, 'PENDING')}
                      >
                        <CheckCircle size={16} color={COLORS.white} />
                        <Text style={styles.acceptText}>Accept Order</Text>
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <TouchableOpacity 
                      style={styles.transitionBtn}
                      onPress={() => handleStatusTransition(order.id, order.status)}
                    >
                      <ChefHat size={16} color={COLORS.white} />
                      <Text style={styles.transitionBtnText}>
                        {order.status === 'ACCEPTED' && 'Start Cooking (Preparing)'}
                        {order.status === 'PREPARING' && 'Mark as Packed'}
                        {order.status === 'PACKED' && 'Dispatch Delivery Partner'}
                        {order.status === 'DISPATCHED' && 'Complete Delivery'}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              ))
            )}
          </View>
        )}

        {/* KITCHEN MENU TAB */}
        {activeTab === 'MENU_LIST' && (
          <View>
            <Text style={styles.sectionHeader}>Traditional Kitchen Menu ({products.length} Items)</Text>
            {products.map((item) => {
              const defaultVar = item.variants[0];
              return (
                <View {...{ key: item.id } as any} style={styles.menuItemRow}>
                  <View style={styles.menuItemLeft}>
                    <Text style={styles.menuItemName}>{item.name}</Text>
                    <Text style={styles.menuItemDetails}>Price: ₹{defaultVar.price} • Variant: {defaultVar.weight}</Text>
                  </View>
                  <View style={styles.availBadge}>
                    <Text style={styles.availText}>Active</Text>
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {/* ADD DISH TAB */}
        {activeTab === 'ADD_ITEM' && (
          <View style={styles.formCard}>
            <Text style={styles.sectionHeader}>Add Homemade Dish to Menu</Text>
            <Text style={styles.helperText}>Add comfort meals like Zomato/Swiggy partners (e.g. Sambar Rice, Mudhapappu) so clients can purchase them instantly.</Text>

            <Text style={styles.inputLabel}>Dish Name (English) *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Sambar Rice Combo"
              placeholderTextColor={COLORS.muted}
              value={newItemName}
              onChangeText={setNewItemName}
            />

            <Text style={styles.inputLabel}>Dish Name (Telugu Translation)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. సాంబార్ అన్నం"
              placeholderTextColor={COLORS.muted}
              value={newItemTelugu}
              onChangeText={setNewItemTelugu}
            />

            <Text style={styles.inputLabel}>Description *</Text>
            <TextInput
              style={[styles.input, { height: 60, textAlignVertical: 'top' }]}
              placeholder="Describe details, spice level, oil type, etc."
              placeholderTextColor={COLORS.muted}
              multiline
              value={newItemDesc}
              onChangeText={setNewItemDesc}
            />

            <View style={styles.row}>
              <View style={styles.col}>
                <Text style={styles.inputLabel}>Price (INR) *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. 140"
                  placeholderTextColor={COLORS.muted}
                  keyboardType="numeric"
                  value={newItemPrice}
                  onChangeText={setNewItemPrice}
                />
              </View>

              <View style={styles.col}>
                <Text style={styles.inputLabel}>Serving/Weight *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. 250g or Bowl"
                  placeholderTextColor={COLORS.muted}
                  value={newItemWeight}
                  onChangeText={setNewItemWeight}
                />
              </View>
            </View>

            <Text style={styles.inputLabel}>Category *</Text>
            <View style={styles.categoryPills}>
              {categories.map((cat) => {
                const isSelected = newItemCategory === cat.id;
                return (
                  <TouchableOpacity
                    {...{ key: cat.id } as any}
                    style={[styles.catPill, isSelected && styles.catPillSelected]}
                    onPress={() => setNewItemCategory(cat.id)}
                  >
                    <Text style={[styles.catPillText, isSelected && styles.catPillTextSelected]}>{cat.name.split(' ')[0]}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.inputLabel}>Ingredients</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Lentils, Basmati Rice, Spices, Ghee"
              placeholderTextColor={COLORS.muted}
              value={newItemIngredients}
              onChangeText={setNewItemIngredients}
            />

            <TouchableOpacity 
              style={styles.saveBtn}
              onPress={handleAddItem}
              activeOpacity={0.8}
            >
              <Text style={styles.saveBtnText}>Add Item to Sell</Text>
            </TouchableOpacity>
          </View>
        )}

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    height: 48,
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  tabButtonActive: {
    borderBottomWidth: 3,
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    fontSize: 12,
    color: COLORS.muted,
    fontWeight: '600',
  },
  tabTextActive: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 80,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 12,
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
  orderCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderId: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  orderTime: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 2,
  },
  statusPill: {
    backgroundColor: COLORS.preparingBg,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: COLORS.preparingText,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 12,
  },
  itemsBlock: {
    gap: 4,
  },
  itemRow: {
    fontSize: 14,
    color: COLORS.dark,
  },
  chefInstructions: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '500',
    backgroundColor: COLORS.preparingBg,
    padding: 8,
    borderRadius: 6,
    marginTop: 8,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  btn: {
    flex: 1,
    height: 40,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
  },
  declineBtn: {
    borderColor: COLORS.error,
    backgroundColor: COLORS.cancelledBg,
  },
  declineText: {
    color: COLORS.error,
    fontSize: 14,
    fontWeight: 'bold',
  },
  acceptBtn: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  acceptText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  transitionBtn: {
    backgroundColor: COLORS.primary,
    height: 40,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  transitionBtnText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  emptySubtitle: {
    fontSize: 13,
    color: COLORS.muted,
    marginTop: 4,
  },
  menuItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  menuItemLeft: {
    flex: 1,
  },
  menuItemName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  menuItemDetails: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 2,
  },
  availBadge: {
    backgroundColor: COLORS.deliveredBg,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  availText: {
    fontSize: 11,
    color: COLORS.success,
    fontWeight: 'bold',
  },
  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  helperText: {
    fontSize: 12,
    color: COLORS.muted,
    marginBottom: 16,
    lineHeight: 18,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 40,
    fontSize: 13,
    color: COLORS.dark,
    backgroundColor: COLORS.background,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  col: {
    flex: 1,
  },
  categoryPills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 10,
  },
  catPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  catPillSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  catPillText: {
    fontSize: 12,
    color: COLORS.muted,
    fontWeight: '500',
  },
  catPillTextSelected: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  saveBtn: {
    backgroundColor: COLORS.primary,
    height: 44,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  saveBtnText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
  },
});
export default KitchenDashboard;
