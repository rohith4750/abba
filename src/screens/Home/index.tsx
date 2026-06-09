import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TextInput, 
  Image, 
  TouchableOpacity, 
  FlatList,
  Dimensions
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Search, ShoppingBag } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY } from '../../constants/theme';
import { Header } from '../../components/Header';
import { ProductCard } from '../../components/ProductCard';
import { useStore } from '../../store/useStore';

const { width } = Dimensions.get('window');

export const HomeScreen = () => {
  const navigation = useNavigation<any>();
  const { products, categories, cart } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Cart badge count
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Filter products based on search and selected category
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? p.categoryId === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <View style={styles.container}>
      {/* Sticky Header with Logo and Cart Icon */}
      <Header 
        title="అబ్బా ఏమి రుచి అండి"
        showCart
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Search size={20} color={COLORS.muted} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search pickles, podis, sweets..."
            placeholderTextColor={COLORS.muted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Hero Banner (16:7) */}
        <TouchableOpacity 
          style={styles.bannerWrapper} 
          activeOpacity={0.9}
          onPress={() => navigation.navigate('ProductDetails' as any, { productId: 'prod1' })}
        >
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=800&auto=format&fit=crop&q=80' }} 
            style={styles.bannerImage}
            resizeMode="cover"
          />
          <View style={styles.bannerOverlay}>
            <Text style={styles.bannerTag}>TODAY'S SPECIAL</Text>
            <Text style={styles.bannerTitle}>Authentic Andhra Avakaya</Text>
            <Text style={styles.bannerSubtitle}>Fresh batch from Amma's kitchen. Buy Now!</Text>
          </View>
        </TouchableOpacity>

        {/* Category Horizontal Strip */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Browse Categories</Text>
          <TouchableOpacity onPress={() => navigation.navigate('CategoriesTab' as any)}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.categoryScroll}
        >
          <TouchableOpacity
            style={[
              styles.categoryChip,
              selectedCategory === null && styles.categoryChipActive
            ]}
            onPress={() => setSelectedCategory(null)}
          >
            <Text style={[styles.categoryEmoji, selectedCategory === null && styles.categoryEmojiActive]}>🥘</Text>
            <Text style={[styles.categoryText, selectedCategory === null && styles.categoryTextActive]}>All Foods</Text>
          </TouchableOpacity>

          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryChip,
                  isSelected && styles.categoryChipActive
                ]}
                onPress={() => setSelectedCategory(cat.id)}
              >
                <Text style={styles.categoryEmoji}>{cat.icon}</Text>
                <Text style={[
                  styles.categoryText,
                  isSelected && styles.categoryTextActive
                ]}>
                  {cat.name.split(' & ')[0].split(' ')[1] || cat.name.split(' ')[0]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Product Grid Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Fresh Homemade Delicacies</Text>
        </View>

        {/* Empty Search Results state */}
        {filteredProducts.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🥣</Text>
            <Text style={styles.emptyText}>No items found matching your filter.</Text>
            <TouchableOpacity 
              style={styles.clearFilterButton} 
              onPress={() => { setSearchQuery(''); setSelectedCategory(null); }}
            >
              <Text style={styles.clearFilterText}>Reset Filters</Text>
            </TouchableOpacity>
          </View>
        ) : (
          /* Two Column Product Grid */
          <View style={styles.productGrid}>
            {filteredProducts.map((p) => (
              <View {...{ key: p.id } as any} style={{ width: '48%' }}>
                <ProductCard product={p} />
              </View>
            ))}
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
  scrollContent: {
    paddingBottom: 80,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: 16,
    marginVertical: 12,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 3,
    elevation: 1,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.dark,
    height: '100%',
  },
  bannerWrapper: {
    marginHorizontal: 16,
    height: (width - 32) * (7 / 16),
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 20,
    backgroundColor: COLORS.lightGray,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    top: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'flex-end',
    padding: 16,
  },
  bannerTag: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.secondary,
    letterSpacing: 1,
    marginBottom: 4,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 2,
  },
  bannerSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.85)',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h3,
    fontWeight: 'bold',
  },
  seeAllText: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  categoryScroll: {
    paddingLeft: 16,
    paddingRight: 8,
    marginBottom: 20,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryEmoji: {
    fontSize: 14,
    marginRight: 6,
  },
  categoryEmojiActive: {
    color: COLORS.white,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.dark,
  },
  categoryTextActive: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
    marginHorizontal: 16,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emptyEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.muted,
    marginBottom: 16,
  },
  clearFilterButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  clearFilterText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: 'bold',
  },
});
export default HomeScreen;
