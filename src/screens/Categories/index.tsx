import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  FlatList, 
  SafeAreaView 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ChevronRight } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY } from '../../constants/theme';
import { Header } from '../../components/Header';
import { useStore } from '../../store/useStore';

export const CategoriesScreen = () => {
  const navigation = useNavigation<any>();
  const { categories, products } = useStore();

  const getProductCount = (catId: string) => {
    return products.filter((p) => p.categoryId === catId).length;
  };

  return (
    <View style={styles.container}>
      <Header title="All Categories" showCart />
      
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const count = getProductCount(item.id);
          return (
            <TouchableOpacity 
              style={styles.categoryCard}
              activeOpacity={0.8}
              onPress={() => {
                // We'll navigate to Home or filter by category
                navigation.navigate('Home' as any, { selectedCategory: item.id } as any);
              }}
            >
              <View style={styles.leftInfo}>
                <View style={styles.iconCircle}>
                  <Text style={styles.emoji}>{item.icon}</Text>
                </View>
                <View>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.count}>{count} delicious items available</Text>
                </View>
              </View>

              <ChevronRight color={COLORS.muted} size={20} />
            </TouchableOpacity>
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
  categoryCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    shadowColor: COLORS.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  leftInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emoji: {
    fontSize: 24,
  },
  name: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  count: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 2,
  },
});
export default CategoriesScreen;
