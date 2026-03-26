import React from 'react';
import {
  View, Text, FlatList, Image, TouchableOpacity, StyleSheet, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const WishlistScreen = ({ navigation }) => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart, isInCart } = useCart();

  const renderItem = ({ item }) => {
    const inCart = isInCart(item.id);
    return (
      <View style={styles.card}>
        <Image source={{ uri: item.images[0] }} style={styles.image} />
        <View style={styles.info}>
          <Text style={styles.brand}>{item.brand}</Text>
          <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.price}>₹{item.price.toLocaleString()}</Text>
            <Text style={styles.originalPrice}>₹{item.originalPrice.toLocaleString()}</Text>
          </View>
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.cartBtn, inCart && styles.cartBtnActive]}
              onPress={() => {
                if (!inCart) addToCart(item);
                else navigation.navigate('CartTab');
              }}
            >
              <Ionicons name={inCart ? 'bag-check' : 'bag-add-outline'} size={16} color={COLORS.white} />
              <Text style={styles.cartBtnText}>{inCart ? 'In Cart' : 'Add to Cart'}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.removeBtn}
              onPress={() => removeFromWishlist(item.id)}
            >
              <Ionicons name="trash-outline" size={18} color={COLORS.accent} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Wishlist</Text>
        <Text style={styles.headerCount}>{wishlistItems.length} items</Text>
      </View>

      {wishlistItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="heart-outline" size={80} color={COLORS.textLight} />
          <Text style={styles.emptyTitle}>Your wishlist is empty</Text>
          <Text style={styles.emptySubtext}>Save items you love for later</Text>
          <TouchableOpacity
            style={styles.shopBtn}
            onPress={() => navigation.navigate('HomeTab')}
          >
            <Text style={styles.shopBtnText}>Explore Products</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={wishlistItems}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ padding: SIZES.md }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: SIZES.md, paddingTop: 50, paddingBottom: SIZES.sm,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 12, backgroundColor: COLORS.white,
    justifyContent: 'center', alignItems: 'center', ...SHADOWS.small,
  },
  headerTitle: {
    flex: 1, fontSize: SIZES.fontXl, color: COLORS.textPrimary,
    ...FONTS.bold, marginLeft: SIZES.md,
  },
  headerCount: { fontSize: SIZES.fontSm, color: COLORS.textSecondary, ...FONTS.medium },
  card: {
    flexDirection: 'row', backgroundColor: COLORS.white, borderRadius: SIZES.radiusLg,
    padding: SIZES.sm + 4, marginBottom: SIZES.sm + 4, ...SHADOWS.small,
  },
  image: { width: 110, height: 110, borderRadius: SIZES.radiusMd, backgroundColor: '#F5F5F5' },
  info: { flex: 1, marginLeft: SIZES.sm + 4 },
  brand: { fontSize: SIZES.fontXs, color: COLORS.textLight, ...FONTS.medium, textTransform: 'uppercase' },
  name: { fontSize: SIZES.fontMd, color: COLORS.textPrimary, ...FONTS.semiBold, marginTop: 2 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 },
  price: { fontSize: SIZES.fontLg, color: COLORS.textPrimary, ...FONTS.bold },
  originalPrice: { fontSize: SIZES.fontSm, color: COLORS.textLight, textDecorationLine: 'line-through' },
  actions: { flexDirection: 'row', alignItems: 'center', marginTop: 10, gap: 8 },
  cartBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: COLORS.primary, paddingVertical: 8, borderRadius: SIZES.radiusSm, gap: 6,
  },
  cartBtnActive: { backgroundColor: COLORS.success },
  cartBtnText: { color: COLORS.white, fontSize: SIZES.fontSm, ...FONTS.semiBold },
  removeBtn: {
    width: 36, height: 36, borderRadius: 10, backgroundColor: COLORS.accent + '15',
    justifyContent: 'center', alignItems: 'center',
  },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: SIZES.lg },
  emptyTitle: { fontSize: SIZES.fontXxl, color: COLORS.textPrimary, ...FONTS.bold, marginTop: SIZES.lg },
  emptySubtext: { fontSize: SIZES.fontMd, color: COLORS.textSecondary, marginTop: 8 },
  shopBtn: {
    backgroundColor: COLORS.primary, paddingHorizontal: 32, paddingVertical: 14,
    borderRadius: SIZES.radiusMd, marginTop: SIZES.xl,
  },
  shopBtnText: { color: COLORS.white, fontSize: SIZES.fontLg, ...FONTS.bold },
});

export default WishlistScreen;
