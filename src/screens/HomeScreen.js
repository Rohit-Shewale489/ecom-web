import React, { useState } from 'react';
import {
  View, Text, ScrollView, FlatList, TouchableOpacity,
  StyleSheet, StatusBar, Dimensions, Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';
import { products, categories, banners } from '../data/products';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import BannerCarousel from '../components/BannerCarousel';
import SearchBar from '../components/SearchBar';
import { useCart } from '../context/CartContext';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  const featuredProducts = products.filter(p => p.rating >= 4.3);
  const dealProducts = products.filter(p => p.discount >= 45);

  const renderSectionHeader = (title, subtitle, onSeeAll) => (
    <View style={styles.sectionHeader}>
      <View>
        <Text style={styles.sectionTitle}>{title}</Text>
        {subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}
      </View>
      {onSeeAll && (
        <TouchableOpacity onPress={onSeeAll}>
          <Text style={styles.seeAllText}>See All →</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello! 👋</Text>
          <Text style={styles.headerTitle}>What are you looking for?</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Notifications')}>
            <Ionicons name="notifications-outline" size={24} color={COLORS.textPrimary} />
            <View style={styles.notifDot} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('CartTab')}>
            <Ionicons name="bag-handle-outline" size={24} color={COLORS.textPrimary} />
            {cartCount > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
        {/* Search */}
        <View style={{ marginTop: 8 }}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            onFilterPress={() => navigation.navigate('ProductList', { filter: true })}
          />
        </View>

        {/* Banner Carousel */}
        <BannerCarousel banners={banners} />

        {/* Categories */}
        {renderSectionHeader('Categories', null, () => navigation.navigate('CategoriesTab'))}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: SIZES.md }}
        >
          {categories.map(cat => (
            <CategoryCard
              key={cat.id}
              category={cat}
              onPress={() => navigation.navigate('ProductList', { category: cat })}
            />
          ))}
        </ScrollView>

        {/* Flash Deals */}
        {renderSectionHeader('⚡ Flash Deals', 'Ending in 2 hours', () =>
          navigation.navigate('ProductList', { title: 'Flash Deals', filter: 'deals' })
        )}
        <FlatList
          data={dealProducts}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: SIZES.md, gap: 12 }}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={{ width: (width - 48) / 2 }}>
              <ProductCard
                product={item}
                onPress={() => navigation.navigate('ProductDetail', { product: item })}
              />
            </View>
          )}
        />

        {/* Featured Products */}
        {renderSectionHeader('Featured Products', 'Handpicked for you', () =>
          navigation.navigate('ProductList', { title: 'Featured' })
        )}
        <View style={styles.productGrid}>
          {featuredProducts.slice(0, 4).map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onPress={() => navigation.navigate('ProductDetail', { product })}
            />
          ))}
        </View>

        {/* Recently Added */}
        {renderSectionHeader('New Arrivals', 'Just landed', () =>
          navigation.navigate('ProductList', { title: 'New Arrivals' })
        )}
        <View style={styles.productGrid}>
          {products.slice(6, 12).map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onPress={() => navigation.navigate('ProductDetail', { product })}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.md,
    paddingTop: 50,
    paddingBottom: SIZES.sm,
    backgroundColor: COLORS.background,
  },
  greeting: {
    fontSize: SIZES.fontMd,
    color: COLORS.textSecondary,
    ...FONTS.medium,
  },
  headerTitle: {
    fontSize: SIZES.fontXxl,
    color: COLORS.textPrimary,
    ...FONTS.bold,
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 8,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
    position: 'relative',
  },
  notifDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.accent,
  },
  cartBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  cartBadgeText: {
    fontSize: 10,
    color: COLORS.white,
    ...FONTS.bold,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.md,
    marginTop: SIZES.lg,
    marginBottom: SIZES.sm + 4,
  },
  sectionTitle: {
    fontSize: SIZES.fontXl,
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  sectionSubtitle: {
    fontSize: SIZES.fontSm,
    color: COLORS.textSecondary,
    ...FONTS.regular,
    marginTop: 2,
  },
  seeAllText: {
    fontSize: SIZES.fontMd,
    color: COLORS.primary,
    ...FONTS.semiBold,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.md,
  },
});

export default HomeScreen;
