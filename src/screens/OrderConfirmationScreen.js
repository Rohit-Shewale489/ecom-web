import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, StatusBar, Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../theme/theme';

const OrderConfirmationScreen = ({ navigation, route }) => {
  const { order } = route.params;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={styles.content}>
        {/* Success Icon */}
        <View style={styles.successCircle}>
          <View style={styles.successInner}>
            <Ionicons name="checkmark" size={48} color={COLORS.white} />
          </View>
        </View>

        <Text style={styles.title}>Order Placed! 🎉</Text>
        <Text style={styles.subtitle}>
          Your order has been placed successfully and will be delivered soon.
        </Text>

        {/* Order Info Card */}
        <View style={styles.orderCard}>
          <View style={styles.orderRow}>
            <Text style={styles.orderLabel}>Order ID</Text>
            <Text style={styles.orderValue}>{order.id}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.orderRow}>
            <Text style={styles.orderLabel}>Items</Text>
            <Text style={styles.orderValue}>{order.items.length} items</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.orderRow}>
            <Text style={styles.orderLabel}>Total Amount</Text>
            <Text style={[styles.orderValue, styles.totalAmount]}>
              ₹{order.total.toLocaleString()}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.orderRow}>
            <Text style={styles.orderLabel}>Payment</Text>
            <Text style={styles.orderValue}>
              {order.paymentMethod === 'upi' ? 'UPI' :
               order.paymentMethod === 'card' ? 'Card' : 'Cash on Delivery'}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.orderRow}>
            <Text style={styles.orderLabel}>Delivery to</Text>
            <Text style={styles.orderValue}>{order.address.label}</Text>
          </View>
        </View>

        {/* Estimated Delivery */}
        <View style={styles.deliveryCard}>
          <Ionicons name="time-outline" size={20} color={COLORS.primary} />
          <Text style={styles.deliveryText}>
            Estimated delivery: 3-5 business days
          </Text>
        </View>
      </View>

      {/* Bottom Buttons */}
      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={styles.trackBtn}
          onPress={() => navigation.navigate('OrderHistory')}
        >
          <Ionicons name="location-outline" size={20} color={COLORS.primary} />
          <Text style={styles.trackBtnText}>Track Order</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.homeBtn}
          onPress={() => navigation.navigate('HomeTab')}
        >
          <Text style={styles.homeBtnText}>Continue Shopping</Text>
          <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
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
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SIZES.lg,
  },
  successCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.success + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.lg,
  },
  successInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.success,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: SIZES.fontHero,
    color: COLORS.textPrimary,
    ...FONTS.bold,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: SIZES.fontMd,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SIZES.lg,
  },
  orderCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.md,
    ...SHADOWS.medium,
  },
  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  orderLabel: {
    fontSize: SIZES.fontMd,
    color: COLORS.textSecondary,
    ...FONTS.medium,
  },
  orderValue: {
    fontSize: SIZES.fontMd,
    color: COLORS.textPrimary,
    ...FONTS.semiBold,
  },
  totalAmount: {
    color: COLORS.primary,
    ...FONTS.bold,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.borderLight,
  },
  deliveryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary + '10',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: SIZES.radiusMd,
    marginTop: SIZES.md,
    gap: 8,
  },
  deliveryText: {
    fontSize: SIZES.fontMd,
    color: COLORS.primary,
    ...FONTS.medium,
  },
  bottomSection: {
    padding: SIZES.md,
    paddingBottom: 32,
    gap: 12,
  },
  trackBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    gap: 8,
  },
  trackBtnText: {
    fontSize: SIZES.fontLg,
    color: COLORS.primary,
    ...FONTS.bold,
  },
  homeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: SIZES.radiusMd,
    gap: 8,
    ...SHADOWS.medium,
  },
  homeBtnText: {
    fontSize: SIZES.fontLg,
    color: COLORS.white,
    ...FONTS.bold,
  },
});

export default OrderConfirmationScreen;
