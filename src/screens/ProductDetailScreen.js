import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
    Dimensions,
    Image,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { reviews } from '../data/products';
import { COLORS, FONTS, SHADOWS, SIZES } from '../theme/theme';

const { width } = Dimensions.get('window');

const ProductDetailScreen = ({ navigation, route }) => {
  const { product } = route.params;
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addToCart, isInCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);
  const inCart = isInCart(product.id);

  const productReviews = reviews.filter(r => r.productId === product.id);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${product.name} for ₹${product.price.toLocaleString()} - ${product.description}`,
      });
    } catch (error) {
      console.error('Share failed:', error);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Ionicons
          key={i}
          name={i <= rating ? 'star' : i - 0.5 <= rating ? 'star-half' : 'star-outline'}
          size={16}
          color={COLORS.star}
        />
      );
    }
    return stars;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Floating Header */}
      <View style={styles.floatingHeader}>
        <TouchableOpacity style={styles.headerBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerBtn} onPress={() => toggleWishlist(product)}>
            <Ionicons
              name={inWishlist ? 'heart' : 'heart-outline'}
              size={24}
              color={inWishlist ? COLORS.accent : COLORS.textPrimary}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerBtn} onPress={handleShare}>
            <Ionicons name="share-social-outline" size={22} color={COLORS.textPrimary} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Image Gallery */}
        <View style={styles.imageContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / width);
              setActiveImageIndex(index);
            }}
          >
            {product.images.map((img, idx) => (
              <Image key={idx} source={{ uri: img }} style={styles.productImage} />
            ))}
          </ScrollView>
          <View style={styles.imageDots}>
            {product.images.map((_, idx) => (
              <View key={idx} style={[styles.dot, idx === activeImageIndex && styles.dotActive]} />
            ))}
          </View>
          {product.discount > 0 && (
            <View style={styles.discountTag}>
              <Text style={styles.discountTagText}>{product.discount}% OFF</Text>
            </View>
          )}
        </View>

        {/* Product Info */}
        <View style={styles.infoSection}>
          <Text style={styles.brand}>{product.brand}</Text>
          <Text style={styles.productName}>{product.name}</Text>

          {/* Rating */}
          <View style={styles.ratingRow}>
            <View style={styles.ratingBadge}>
              <Text style={styles.ratingBadgeText}>{product.rating}</Text>
              <Ionicons name="star" size={12} color={COLORS.white} />
            </View>
            <Text style={styles.ratingCount}>{product.reviewCount.toLocaleString()} ratings</Text>
          </View>

          {/* Price */}
          <View style={styles.priceSection}>
            <Text style={styles.currentPrice}>₹{product.price.toLocaleString()}</Text>
            {product.originalPrice > product.price && (
              <>
                <Text style={styles.originalPrice}>₹{product.originalPrice.toLocaleString()}</Text>
                <View style={styles.saveBadge}>
                  <Text style={styles.saveText}>
                    Save ₹{(product.originalPrice - product.price).toLocaleString()}
                  </Text>
                </View>
              </>
            )}
          </View>

          {/* Delivery info */}
          <View style={styles.deliveryCard}>
            <Ionicons name="flash" size={18} color={COLORS.success} />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.deliveryTitle}>Free Delivery</Text>
              <Text style={styles.deliverySubtitle}>Estimated delivery by Mar 29-31</Text>
            </View>
          </View>
        </View>

        {/* Quantity Selector */}
        <View style={styles.quantitySection}>
          <Text style={styles.sectionTitle}>Quantity</Text>
          <View style={styles.quantityRow}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => setQuantity(q => Math.max(1, q - 1))}
            >
              <Ionicons name="remove" size={18} color={COLORS.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.qtyText}>{quantity}</Text>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => setQuantity(q => q + 1)}
            >
              <Ionicons name="add" size={18} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Features */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Features</Text>
          {product.features.map((feature, idx) => (
            <View key={idx} style={styles.featureRow}>
              <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>

        {/* Reviews */}
        <View style={styles.section}>
          <View style={styles.reviewHeader}>
            <Text style={styles.sectionTitle}>Reviews</Text>
            <View style={styles.avgRating}>
              {renderStars(product.rating)}
              <Text style={styles.avgRatingText}>{product.rating}/5</Text>
            </View>
          </View>
          {productReviews.length > 0 ? (
            productReviews.map(review => (
              <View key={review.id} style={styles.reviewCard}>
                <View style={styles.reviewTop}>
                  <View style={styles.reviewUser}>
                    <View style={styles.reviewAvatar}>
                      <Text style={styles.reviewAvatarText}>
                        {review.userName.charAt(0)}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.reviewUserName}>{review.userName}</Text>
                      <Text style={styles.reviewDate}>{review.date}</Text>
                    </View>
                  </View>
                  <View style={styles.reviewStars}>
                    {renderStars(review.rating)}
                  </View>
                </View>
                <Text style={styles.reviewComment}>{review.comment}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.noReviews}>No reviews yet. Be the first to review!</Text>
          )}
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomPriceCol}>
          <Text style={styles.bottomPriceLabel}>Total Price</Text>
          <Text style={styles.bottomPrice}>₹{(product.price * quantity).toLocaleString()}</Text>
        </View>
        <TouchableOpacity
          style={[styles.addToCartBtn, inCart && styles.addToCartBtnActive]}
          onPress={() => {
            if (!inCart) {
              addToCart(product, quantity);
            } else {
              navigation.navigate('CartTab');
            }
          }}
        >
          <Ionicons
            name={inCart ? 'bag-check' : 'bag-add'}
            size={20}
            color={COLORS.white}
          />
          <Text style={styles.addToCartText}>
            {inCart ? 'Go to Cart' : 'Add to Cart'}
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
  floatingHeader: {
    position: 'absolute',
    top: 44,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  headerBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
    marginLeft: 6,
  },
  headerRight: {
    flexDirection: 'row',
  },
  imageContainer: {
    position: 'relative',
    backgroundColor: '#F5F5F5',
  },
  productImage: {
    width: width,
    height: width * 0.9,
    resizeMode: 'cover',
  },
  imageDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  dotActive: {
    width: 24,
    backgroundColor: COLORS.white,
  },
  discountTag: {
    position: 'absolute',
    top: 100,
    left: 0,
    backgroundColor: COLORS.discount,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  discountTagText: {
    color: COLORS.white,
    fontSize: SIZES.fontSm,
    ...FONTS.bold,
  },
  infoSection: {
    padding: SIZES.md,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: SIZES.radiusXl,
    borderTopRightRadius: SIZES.radiusXl,
    marginTop: -20,
  },
  brand: {
    fontSize: SIZES.fontSm,
    color: COLORS.textLight,
    ...FONTS.medium,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  productName: {
    fontSize: SIZES.fontXxl,
    color: COLORS.textPrimary,
    ...FONTS.bold,
    marginTop: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 8,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.success,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 3,
  },
  ratingBadgeText: {
    color: COLORS.white,
    fontSize: SIZES.fontSm,
    ...FONTS.bold,
  },
  ratingCount: {
    fontSize: SIZES.fontSm,
    color: COLORS.textSecondary,
  },
  priceSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    gap: 10,
  },
  currentPrice: {
    fontSize: SIZES.fontHero,
    color: COLORS.textPrimary,
    ...FONTS.extraBold,
  },
  originalPrice: {
    fontSize: SIZES.fontLg,
    color: COLORS.textLight,
    textDecorationLine: 'line-through',
  },
  saveBadge: {
    backgroundColor: COLORS.success + '20',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  saveText: {
    fontSize: SIZES.fontXs,
    color: COLORS.success,
    ...FONTS.bold,
  },
  deliveryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.success + '10',
    padding: 12,
    borderRadius: SIZES.radiusMd,
    marginTop: 14,
  },
  deliveryTitle: {
    fontSize: SIZES.fontMd,
    color: COLORS.success,
    ...FONTS.semiBold,
  },
  deliverySubtitle: {
    fontSize: SIZES.fontSm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  quantitySection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginTop: 8,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  qtyBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  qtyText: {
    fontSize: SIZES.fontXl,
    color: COLORS.textPrimary,
    ...FONTS.bold,
    minWidth: 24,
    textAlign: 'center',
  },
  section: {
    backgroundColor: COLORS.white,
    padding: SIZES.md,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: SIZES.fontXl,
    color: COLORS.textPrimary,
    ...FONTS.bold,
    marginBottom: 12,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  featureText: {
    fontSize: SIZES.fontMd,
    color: COLORS.textSecondary,
    ...FONTS.medium,
  },
  description: {
    fontSize: SIZES.fontMd,
    color: COLORS.textSecondary,
    lineHeight: 22,
    ...FONTS.regular,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  avgRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  avgRatingText: {
    fontSize: SIZES.fontSm,
    color: COLORS.textSecondary,
    ...FONTS.medium,
    marginLeft: 4,
  },
  reviewCard: {
    backgroundColor: COLORS.background,
    padding: 14,
    borderRadius: SIZES.radiusMd,
    marginBottom: 10,
  },
  reviewTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  reviewUser: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  reviewAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reviewAvatarText: {
    color: COLORS.white,
    fontSize: SIZES.fontLg,
    ...FONTS.bold,
  },
  reviewUserName: {
    fontSize: SIZES.fontMd,
    color: COLORS.textPrimary,
    ...FONTS.semiBold,
  },
  reviewDate: {
    fontSize: SIZES.fontXs,
    color: COLORS.textLight,
  },
  reviewStars: {
    flexDirection: 'row',
  },
  reviewComment: {
    fontSize: SIZES.fontMd,
    color: COLORS.textSecondary,
    ...FONTS.regular,
    lineHeight: 20,
  },
  noReviews: {
    fontSize: SIZES.fontMd,
    color: COLORS.textLight,
    textAlign: 'center',
    paddingVertical: 20,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: SIZES.md,
    paddingVertical: 12,
    paddingBottom: 28,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    ...SHADOWS.large,
  },
  bottomPriceCol: {
    flex: 1,
  },
  bottomPriceLabel: {
    fontSize: SIZES.fontSm,
    color: COLORS.textLight,
    ...FONTS.medium,
  },
  bottomPrice: {
    fontSize: SIZES.fontXxl,
    color: COLORS.textPrimary,
    ...FONTS.extraBold,
  },
  addToCartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: SIZES.radiusMd,
    gap: 8,
    ...SHADOWS.medium,
  },
  addToCartBtnActive: {
    backgroundColor: COLORS.success,
  },
  addToCartText: {
    color: COLORS.white,
    fontSize: SIZES.fontLg,
    ...FONTS.bold,
  },
});

export default ProductDetailScreen;
