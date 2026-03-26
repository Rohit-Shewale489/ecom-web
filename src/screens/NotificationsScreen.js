import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    FlatList,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { COLORS, FONTS, SHADOWS, SIZES } from '../theme/theme';

const initialNotifications = [
  {
    id: '1', type: 'order', icon: 'cube-outline', color: COLORS.primary,
    title: 'Order Shipped!', message: 'Your order #ORD12345 has been shipped and is on its way.',
    time: '2 hours ago', read: false,
  },
  {
    id: '2', type: 'offer', icon: 'pricetag-outline', color: COLORS.accent,
    title: '🔥 Flash Sale Alert!', message: 'Up to 60% off on Electronics. Hurry, limited time only!',
    time: '5 hours ago', read: false,
  },
  {
    id: '3', type: 'order', icon: 'checkmark-circle-outline', color: COLORS.success,
    title: 'Order Delivered', message: 'Your order #ORD12340 has been delivered successfully.',
    time: '1 day ago', read: true,
  },
  {
    id: '4', type: 'promo', icon: 'gift-outline', color: COLORS.warning,
    title: 'Welcome Offer!', message: 'Use code WELCOME20 to get 20% off on your first order.',
    time: '2 days ago', read: true,
  },
  {
    id: '5', type: 'offer', icon: 'megaphone-outline', color: '#E84393',
    title: 'New Collection', message: 'Summer 2026 fashion collection is now live. Check it out!',
    time: '3 days ago', read: true,
  },
];

const NotificationsScreen = ({ navigation }) => {
  const [notifications, setNotifications] = React.useState(initialNotifications);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={[styles.card, !item.read && styles.cardUnread]} activeOpacity={0.7}>
      <View style={[styles.iconContainer, { backgroundColor: item.color + '18' }]}>
        <Ionicons name={item.icon} size={22} color={item.color} />
      </View>
      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
          {!item.read && <View style={styles.unreadDot} />}
        </View>
        <Text style={styles.message} numberOfLines={2}>{item.message}</Text>
        <Text style={styles.time}>{item.time}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <TouchableOpacity onPress={markAllRead}>
          <Text style={styles.markAllText}>Mark all read</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={notifications}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: SIZES.md }}
        showsVerticalScrollIndicator={false}
      />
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
  markAllText: { fontSize: SIZES.fontSm, color: COLORS.primary, ...FONTS.semiBold },
  card: {
    flexDirection: 'row', backgroundColor: COLORS.white, borderRadius: SIZES.radiusLg,
    padding: SIZES.md, marginBottom: SIZES.sm + 2, ...SHADOWS.small,
  },
  cardUnread: { borderLeftWidth: 3, borderLeftColor: COLORS.primary },
  iconContainer: {
    width: 46, height: 46, borderRadius: 14,
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  content: { flex: 1 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  title: { fontSize: SIZES.fontMd, color: COLORS.textPrimary, ...FONTS.semiBold, flex: 1 },
  unreadDot: {
    width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary,
  },
  message: {
    fontSize: SIZES.fontSm, color: COLORS.textSecondary, ...FONTS.regular,
    lineHeight: 18, marginTop: 4,
  },
  time: { fontSize: SIZES.fontXs, color: COLORS.textLight, ...FONTS.medium, marginTop: 6 },
});

export default NotificationsScreen;
