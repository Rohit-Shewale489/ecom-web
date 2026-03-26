import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
    ScrollView,
    StatusBar,
    StyleSheet,
    Text, TouchableOpacity,
    View,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { useWishlist } from '../context/WishlistContext';
import { COLORS, FONTS, SHADOWS, SIZES } from '../theme/theme';

const ProfileScreen = ({ navigation }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { orders } = useOrders();
  const { wishlistItems } = useWishlist();
  const [isDarkMode, setIsDarkMode] = useState(false);

  if (!isAuthenticated) {
    return (
      <View style={styles.loginPrompt}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
        <View style={styles.loginIcon}>
          <Ionicons name="person-outline" size={48} color={COLORS.primary} />
        </View>
        <Text style={styles.loginTitle}>Welcome to ShopEase</Text>
        <Text style={styles.loginSubtext}>Sign in to access your profile, orders, and wishlist</Text>
        <TouchableOpacity
          style={styles.loginBtn}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.loginBtnText}>Sign In / Sign Up</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const menuItems = [
    {
      section: 'My Account',
      items: [
        { icon: 'receipt-outline', label: 'My Orders', count: orders.length, screen: 'OrderHistory' },
        { icon: 'heart-outline', label: 'Wishlist', count: wishlistItems.length, screen: 'Wishlist' },
        { icon: 'location-outline', label: 'Delivery Addresses', screen: null },
        { icon: 'card-outline', label: 'Payment Methods', screen: null },
      ],
    },
    {
      section: 'Settings',
      items: [
        { icon: 'notifications-outline', label: 'Notifications', screen: 'Notifications' },
        { icon: 'moon-outline', label: 'Dark Mode', toggle: true },
        { icon: 'language-outline', label: 'Language', value: 'English' },
        { icon: 'shield-checkmark-outline', label: 'Privacy & Security', screen: null },
      ],
    },
    {
      section: 'Support',
      items: [
        { icon: 'help-circle-outline', label: 'Help Center', screen: null },
        { icon: 'chatbubble-ellipses-outline', label: 'Contact Us', screen: null },
        { icon: 'document-text-outline', label: 'Terms & Conditions', screen: null },
        { icon: 'information-circle-outline', label: 'About', screen: null },
      ],
    },
  ];

  return (
    <View style={[styles.container, isDarkMode && styles.containerDark]}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user.name.charAt(0).toUpperCase()}
              </Text>
            </View>
            <TouchableOpacity style={styles.editAvatarBtn}>
              <Ionicons name="camera" size={14} color={COLORS.white} />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{orders.length}</Text>
              <Text style={styles.statLabel}>Orders</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{wishlistItems.length}</Text>
              <Text style={styles.statLabel}>Wishlist</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>2</Text>
              <Text style={styles.statLabel}>Addresses</Text>
            </View>
          </View>
        </View>

        {/* Menu Sections */}
        {menuItems.map((section, sIdx) => (
          <View key={sIdx} style={styles.menuSection}>
            <Text style={styles.menuSectionTitle}>{section.section}</Text>
            <View style={styles.menuCard}>
              {section.items.map((item, iIdx) => (
                <TouchableOpacity
                  key={iIdx}
                  style={[
                    styles.menuItem,
                    iIdx < section.items.length - 1 && styles.menuItemBorder,
                  ]}
                  onPress={() => {
                    if (item.toggle && item.label === 'Dark Mode') {
                      setIsDarkMode(prev => !prev);
                    } else if (item.screen) {
                      navigation.navigate(item.screen);
                    }
                  }}
                >
                  <View style={styles.menuItemLeft}>
                    <View style={styles.menuIconContainer}>
                      <Ionicons name={item.icon} size={20} color={COLORS.primary} />
                    </View>
                    <Text style={styles.menuItemLabel}>{item.label}</Text>
                  </View>
                  <View style={styles.menuItemRight}>
                    {item.count !== undefined && (
                      <View style={styles.countBadge}>
                        <Text style={styles.countText}>{item.count}</Text>
                      </View>
                    )}
                    {item.toggle && (
                      <Text style={styles.menuItemValue}>{isDarkMode ? 'On' : 'Off'}</Text>
                    )}
                    {item.value && (
                      <Text style={styles.menuItemValue}>{item.value}</Text>
                    )}
                    <Ionicons name="chevron-forward" size={18} color={COLORS.textLight} />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Ionicons name="log-out-outline" size={20} color={COLORS.accent} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>ShopEase v1.0.0</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  containerDark: {
    backgroundColor: COLORS.darkBg,
  },
  loginPrompt: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: SIZES.lg,
  },
  loginIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.lg,
  },
  loginTitle: {
    fontSize: SIZES.fontXxl,
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  loginSubtext: {
    fontSize: SIZES.fontMd,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 22,
  },
  loginBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 40,
    paddingVertical: 14,
    borderRadius: SIZES.radiusMd,
    marginTop: SIZES.xl,
    ...SHADOWS.medium,
  },
  loginBtnText: {
    color: COLORS.white,
    fontSize: SIZES.fontLg,
    ...FONTS.bold,
  },
  profileHeader: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: SIZES.lg,
    backgroundColor: COLORS.white,
    borderBottomLeftRadius: SIZES.radiusXl,
    borderBottomRightRadius: SIZES.radiusXl,
    ...SHADOWS.small,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: SIZES.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 32,
    color: COLORS.white,
    ...FONTS.bold,
  },
  editAvatarBtn: {
    position: 'absolute',
    bottom: 0,
    right: -4,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  userName: {
    fontSize: SIZES.fontXxl,
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  userEmail: {
    fontSize: SIZES.fontMd,
    color: COLORS.textSecondary,
    ...FONTS.regular,
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: SIZES.lg,
    backgroundColor: COLORS.background,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.md,
    marginHorizontal: SIZES.lg,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: SIZES.fontXxl,
    color: COLORS.textPrimary,
    ...FONTS.bold,
  },
  statLabel: {
    fontSize: SIZES.fontSm,
    color: COLORS.textSecondary,
    ...FONTS.medium,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: COLORS.border,
  },
  menuSection: {
    marginTop: SIZES.lg,
    paddingHorizontal: SIZES.md,
  },
  menuSectionTitle: {
    fontSize: SIZES.fontSm,
    color: COLORS.textLight,
    ...FONTS.semiBold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
    marginLeft: 4,
  },
  menuCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusLg,
    ...SHADOWS.small,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: SIZES.md,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.primary + '12',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuItemLabel: {
    fontSize: SIZES.fontMd,
    color: COLORS.textPrimary,
    ...FONTS.medium,
  },
  menuItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  countBadge: {
    backgroundColor: COLORS.primary + '20',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: SIZES.radiusFull,
  },
  countText: {
    fontSize: SIZES.fontSm,
    color: COLORS.primary,
    ...FONTS.bold,
  },
  menuItemValue: {
    fontSize: SIZES.fontSm,
    color: COLORS.textSecondary,
    ...FONTS.medium,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: SIZES.md,
    marginTop: SIZES.xl,
    paddingVertical: 14,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1.5,
    borderColor: COLORS.accent + '40',
    backgroundColor: COLORS.accent + '08',
    gap: 8,
  },
  logoutText: {
    fontSize: SIZES.fontLg,
    color: COLORS.accent,
    ...FONTS.semiBold,
  },
  version: {
    textAlign: 'center',
    fontSize: SIZES.fontSm,
    color: COLORS.textLight,
    marginTop: SIZES.md,
  },
});

export default ProfileScreen;
