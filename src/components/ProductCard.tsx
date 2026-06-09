import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Heart, Plus, Star } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY } from '../constants/theme';
import { Product } from '../types';
import { useStore } from '../store/useStore';

interface ProductCardProps {
  product: Product;
  key?: string | number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigation = useNavigation<any>();
  const { toggleWishlist, isInWishlist, addToCart } = useStore();
  const isWishlisted = isInWishlist(product.id);
  
  // Find default variant
  const defaultVariant = product.variants.find(v => v.isDefault) || product.variants[0];
  const [selectedVariant, setSelectedVariant] = useState(defaultVariant);

  const handleAddToCart = () => {
    addToCart(product.id, selectedVariant.id, 1);
    Alert.alert(
      "Added to Cart!",
      `${product.name} (${selectedVariant.weight}) has been added to your cart.`,
      [{ text: "OK", style: "default" }]
    );
  };

  // Get average rating
  const avgRating = product.reviews.length > 0 
    ? (product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length).toFixed(1)
    : 'New';

  return (
    <TouchableOpacity 
      style={styles.card}
      activeOpacity={0.9}
      onPress={() => navigation.navigate('ProductDetails' as any, { productId: product.id })}
    >
      {/* Product Image */}
      <View style={styles.imageContainer}>
        <Image 
          source={{ uri: product.images[0] }} 
          style={styles.image} 
          resizeMode="cover"
        />
        
        {/* Wishlist Button */}
        <TouchableOpacity 
          style={styles.wishlistButton}
          activeOpacity={0.7}
          onPress={() => toggleWishlist(product.id)}
        >
          <Heart 
            size={18} 
            color={isWishlisted ? COLORS.primary : COLORS.muted} 
            fill={isWishlisted ? COLORS.primary : 'transparent'} 
          />
        </TouchableOpacity>

        {/* Rating Badge */}
        <View style={styles.ratingBadge}>
          <Star size={10} color={COLORS.secondary} fill={COLORS.secondary} />
          <Text style={styles.ratingText}>{avgRating}</Text>
        </View>
      </View>

      {/* Info Container */}
      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        
        {/* Variant chips row */}
        <View style={styles.variantsRow}>
          {product.variants.map((v) => {
            const isSelected = selectedVariant.id === v.id;
            return (
              <TouchableOpacity
                key={v.id}
                style={[
                  styles.variantChip,
                  isSelected && styles.variantChipSelected
                ]}
                onPress={() => setSelectedVariant(v)}
              >
                <Text style={[
                  styles.variantText,
                  isSelected && styles.variantTextSelected
                ]}>
                  {v.weight}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Price and Add button */}
        <View style={styles.footerRow}>
          <View>
            <View style={styles.priceContainer}>
              <Text style={styles.price}>₹{selectedVariant.price}</Text>
              {selectedVariant.mrp > selectedVariant.price && (
                <Text style={styles.mrp}>₹{selectedVariant.mrp}</Text>
              )}
            </View>
          </View>

          <TouchableOpacity 
            style={styles.addButton}
            activeOpacity={0.8}
            onPress={handleAddToCart}
          >
            <Plus size={18} color={COLORS.white} strokeWidth={3} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 12,
    shadowColor: COLORS.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: 16,
    width: '100%',
    overflow: 'hidden',
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 4/3,
    position: 'relative',
    backgroundColor: COLORS.lightGray,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  wishlistButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  ratingBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 3,
  },
  infoContainer: {
    padding: 10,
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.dark,
    lineHeight: 18,
    height: 36,
  },
  variantsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: 8,
    gap: 4,
  },
  variantChip: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  variantChipSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  variantText: {
    fontSize: 9,
    color: COLORS.muted,
    fontWeight: '500',
  },
  variantTextSelected: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  price: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  mrp: {
    fontSize: 11,
    color: COLORS.muted,
    textDecorationLine: 'line-through',
  },
  addButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
export default ProductCard;
