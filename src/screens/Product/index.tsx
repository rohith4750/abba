import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView, 
  Platform,
  Alert 
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Star, ShieldAlert, Heart, Calendar, Plus, Minus, Info } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY } from '../../constants/theme';
import { Header } from '../../components/Header';
import { useStore } from '../../store/useStore';

export const ProductDetailsScreen = () => {
  const route = useRoute();
  const navigation = useNavigation<any>();
  const { productId } = route.params as { productId: string };
  const { products, toggleWishlist, isInWishlist, addToCart } = useStore();

  const product = products.find((p) => p.id === productId);
  
  if (!product) {
    return (
      <SafeAreaView style={styles.errorContainer}>
        <Header showBack title="Not Found" />
        <View style={styles.errorContent}>
          <Text style={styles.errorText}>Product not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const defaultVariant = product.variants.find(v => v.isDefault) || product.variants[0];
  const [selectedVariant, setSelectedVariant] = useState(defaultVariant);
  const [quantity, setQuantity] = useState(1);
  const isWishlisted = isInWishlist(product.id);

  const incrementQty = () => setQuantity((prev) => prev + 1);
  const decrementQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    addToCart(product.id, selectedVariant.id, quantity);
    Alert.alert(
      "Added to Cart!",
      `${quantity}x ${product.name} (${selectedVariant.weight}) has been added to your cart.`,
      [
        { text: "Continue Shopping", style: "cancel" },
        { text: "Go to Cart", onPress: () => navigation.navigate('Cart' as any) }
      ]
    );
  };

  const avgRating = product.reviews.length > 0 
    ? (product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length).toFixed(1)
    : 'New';

  return (
    <View style={styles.container}>
      <Header 
        showBack 
        title="Product Details" 
        rightElement={
          <TouchableOpacity 
            style={styles.wishlistHeaderBtn}
            onPress={() => toggleWishlist(product.id)}
            activeOpacity={0.7}
          >
            <Heart 
              size={22} 
              color={isWishlisted ? COLORS.primary : COLORS.dark} 
              fill={isWishlisted ? COLORS.primary : 'transparent'}
            />
          </TouchableOpacity>
        }
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Product Image (4:3) */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: product.images[0] }} style={styles.image} resizeMode="cover" />
        </View>

        {/* Info Block */}
        <View style={styles.detailsBlock}>
          <Text style={styles.title}>{product.name}</Text>
          
          {/* Rating & Stock */}
          <View style={styles.ratingRow}>
            <View style={styles.ratingStars}>
              <Star size={16} color={COLORS.secondary} fill={COLORS.secondary} />
              <Text style={styles.ratingVal}>{avgRating}</Text>
              <Text style={styles.ratingCount}>({product.reviews.length} reviews)</Text>
            </View>
            <Text style={[
              styles.stockStatus,
              selectedVariant.stock > 0 ? styles.inStock : styles.outOfStock
            ]}>
              {selectedVariant.stock > 0 ? 'Freshly Ground & In Stock' : 'Sold Out'}
            </Text>
          </View>

          {/* Price details */}
          <View style={styles.priceRow}>
            <Text style={styles.price}>₹{selectedVariant.price}</Text>
            {selectedVariant.mrp > selectedVariant.price && (
              <>
                <Text style={styles.mrp}>₹{selectedVariant.mrp}</Text>
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>
                    {Math.round(((selectedVariant.mrp - selectedVariant.price) / selectedVariant.mrp) * 100)}% OFF
                  </Text>
                </View>
              </>
            )}
          </View>

          {/* Weight variant selectors */}
          <Text style={styles.sectionLabel}>Select Variant (Weight)</Text>
          <View style={styles.variantList}>
            {product.variants.map((v) => {
              const isSelected = selectedVariant.id === v.id;
              return (
                <TouchableOpacity
                  key={v.id}
                  style={[
                    styles.variantPill,
                    isSelected && styles.variantPillSelected
                  ]}
                  onPress={() => setSelectedVariant(v)}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.variantWeightText,
                    isSelected && styles.variantWeightTextSelected
                  ]}>
                    {v.weight}
                  </Text>
                  <Text style={[
                    styles.variantPriceText,
                    isSelected && styles.variantPriceTextSelected
                  ]}>
                    ₹{v.price}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.divider} />

          {/* Description */}
          <Text style={styles.sectionLabel}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>

          {/* Ingredients list */}
          <Text style={styles.sectionLabel}>Ingredients</Text>
          <View style={styles.ingredientsBox}>
            <Text style={styles.ingredientsText}>{product.ingredients}</Text>
          </View>

          {/* Care Guidelines / Instructions */}
          <View style={styles.infoBox}>
            <Info size={18} color={COLORS.primary} />
            <Text style={styles.infoText}>
              Shelf Life: 6 Months. Store in dry, airtight jar. Always use dry spoon.
            </Text>
          </View>

          <View style={styles.divider} />

          {/* Reviews List */}
          <Text style={styles.sectionLabel}>Customer Reviews ({product.reviews.length})</Text>
          {product.reviews.length === 0 ? (
            <Text style={styles.noReviews}>No reviews yet. Be the first to order and review!</Text>
          ) : (
            product.reviews.map((r) => (
              <View key={r.id} style={styles.reviewItem}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewName}>{r.userName}</Text>
                  <View style={styles.reviewRating}>
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={12} 
                        color={i < r.rating ? COLORS.secondary : COLORS.lightGray} 
                        fill={i < r.rating ? COLORS.secondary : 'transparent'} 
                      />
                    ))}
                  </View>
                </View>
                <Text style={styles.reviewComment}>{r.comment}</Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>

      {/* Sticky Bottom Bar with steppers & Add to Cart */}
      <View style={styles.bottomStickyBar}>
        <View style={styles.stepperContainer}>
          <TouchableOpacity 
            style={styles.stepperBtn} 
            onPress={decrementQty}
            activeOpacity={0.7}
          >
            <Minus size={16} color={COLORS.primary} strokeWidth={2.5} />
          </TouchableOpacity>
          <Text style={styles.stepperVal}>{quantity}</Text>
          <TouchableOpacity 
            style={styles.stepperBtn} 
            onPress={incrementQty}
            activeOpacity={0.7}
          >
            <Plus size={16} color={COLORS.primary} strokeWidth={2.5} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={[styles.addToCartButton, selectedVariant.stock <= 0 && styles.disabledBtn]}
          onPress={handleAddToCart}
          disabled={selectedVariant.stock <= 0}
          activeOpacity={0.8}
        >
          <Text style={styles.addToCartText}>
            {selectedVariant.stock > 0 ? `Add to Cart • ₹${selectedVariant.price * quantity}` : 'Out of Stock'}
          </Text>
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
    paddingBottom: 100,
  },
  errorContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  errorContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: COLORS.muted,
  },
  wishlistHeaderBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 4 / 3,
    backgroundColor: COLORS.lightGray,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  detailsBlock: {
    backgroundColor: COLORS.cardBg,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20,
    padding: 16,
    shadowColor: COLORS.dark,
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.dark,
    lineHeight: 28,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  ratingStars: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingVal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginLeft: 4,
  },
  ratingCount: {
    fontSize: 13,
    color: COLORS.muted,
    marginLeft: 4,
  },
  stockStatus: {
    fontSize: 12,
    fontWeight: '600',
  },
  inStock: {
    color: COLORS.success,
  },
  outOfStock: {
    color: COLORS.error,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
    gap: 8,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  mrp: {
    fontSize: 16,
    color: COLORS.muted,
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    backgroundColor: COLORS.cancelledBg,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  discountText: {
    color: COLORS.error,
    fontSize: 11,
    fontWeight: 'bold',
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginTop: 16,
    marginBottom: 8,
  },
  variantList: {
    flexDirection: 'row',
    gap: 12,
  },
  variantPill: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  variantPillSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  variantWeightText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
  },
  variantWeightTextSelected: {
    color: COLORS.white,
  },
  variantPriceText: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 2,
  },
  variantPriceTextSelected: {
    color: COLORS.white,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 16,
  },
  description: {
    fontSize: 14,
    color: COLORS.muted,
    lineHeight: 22,
  },
  ingredientsBox: {
    backgroundColor: COLORS.background,
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  ingredientsText: {
    fontSize: 13,
    color: COLORS.dark,
    lineHeight: 18,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#FFF8F0',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 16,
    gap: 8,
    alignItems: 'center',
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    color: COLORS.muted,
    lineHeight: 18,
  },
  noReviews: {
    fontSize: 13,
    color: COLORS.muted,
    fontStyle: 'italic',
    paddingVertical: 8,
  },
  reviewItem: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingVertical: 12,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewName: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.dark,
  },
  reviewRating: {
    flexDirection: 'row',
  },
  reviewComment: {
    fontSize: 13,
    color: COLORS.muted,
    marginTop: 4,
    lineHeight: 18,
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
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    height: 48,
    paddingHorizontal: 8,
  },
  stepperBtn: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperVal: {
    width: 32,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  addToCartButton: {
    flex: 1,
    backgroundColor: COLORS.primary,
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addToCartText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
  },
  disabledBtn: {
    backgroundColor: COLORS.muted,
    opacity: 0.5,
  },
});
export default ProductDetailsScreen;
