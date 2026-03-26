import React, { useRef, useEffect, useState } from 'react';
import { View, Text, ScrollView, Dimensions, StyleSheet, Animated } from 'react-native';
import { COLORS, SIZES, FONTS } from '../theme/theme';

const { width } = Dimensions.get('window');
const BANNER_WIDTH = width - 32;

const BannerCarousel = ({ banners }) => {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (activeIndex + 1) % banners.length;
      scrollRef.current?.scrollTo({ x: nextIndex * BANNER_WIDTH, animated: true });
      setActiveIndex(nextIndex);
    }, 3500);
    return () => clearInterval(timer);
  }, [activeIndex]);

  const handleScroll = (event) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / BANNER_WIDTH);
    setActiveIndex(index);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        snapToInterval={BANNER_WIDTH}
        decelerationRate="fast"
        contentContainerStyle={{ gap: 0 }}
      >
        {banners.map((banner, index) => (
          <View
            key={banner.id}
            style={[
              styles.banner,
              {
                backgroundColor: banner.color,
                width: BANNER_WIDTH,
              },
            ]}
          >
            <View style={styles.bannerContent}>
              <Text style={styles.bannerTitle}>{banner.title}</Text>
              <Text style={styles.bannerSubtitle}>{banner.subtitle}</Text>
              <View style={styles.shopNowBtn}>
                <Text style={styles.shopNowText}>Shop Now →</Text>
              </View>
            </View>
            <View style={styles.bannerDecor}>
              <View style={[styles.circle, styles.circle1, { backgroundColor: banner.color }]} />
              <View style={[styles.circle, styles.circle2, { backgroundColor: banner.color }]} />
            </View>
          </View>
        ))}
      </ScrollView>
      <View style={styles.dots}>
        {banners.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index === activeIndex && styles.dotActive,
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: SIZES.md,
  },
  banner: {
    height: 160,
    borderRadius: SIZES.radiusLg,
    marginHorizontal: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  bannerContent: {
    padding: SIZES.lg,
    flex: 1,
    justifyContent: 'center',
    zIndex: 2,
  },
  bannerTitle: {
    fontSize: SIZES.fontHero,
    color: COLORS.white,
    ...FONTS.extraBold,
  },
  bannerSubtitle: {
    fontSize: SIZES.fontMd,
    color: 'rgba(255,255,255,0.85)',
    ...FONTS.medium,
    marginTop: 4,
  },
  shopNowBtn: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: SIZES.radiusFull,
    marginTop: 12,
  },
  shopNowText: {
    color: COLORS.white,
    fontSize: SIZES.fontSm,
    ...FONTS.bold,
  },
  bannerDecor: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: '50%',
  },
  circle: {
    position: 'absolute',
    borderRadius: 999,
    opacity: 0.2,
  },
  circle1: {
    width: 150,
    height: 150,
    top: -30,
    right: -30,
    backgroundColor: '#fff',
  },
  circle2: {
    width: 100,
    height: 100,
    bottom: -20,
    right: 40,
    backgroundColor: '#fff',
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.border,
  },
  dotActive: {
    width: 24,
    backgroundColor: COLORS.primary,
  },
});

export default BannerCarousel;
