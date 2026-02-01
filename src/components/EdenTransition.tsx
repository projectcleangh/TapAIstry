import React, { useEffect } from 'react';
import { StyleSheet, View, Text, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  Easing,
  interpolateColor,
} from 'react-native-reanimated';
import { COLORS, FONT_SIZES, FONTS, SPACING, ANIMATION } from '../constants/theme';

const { width, height } = Dimensions.get('window');

interface EdenTransitionProps {
  onComplete: () => void;
}

// Visual journey: fading into greenery, light changing, atmosphere shifting
export default function EdenTransition({ onComplete }: EdenTransitionProps) {
  const fadeProgress = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const greenOverlay = useSharedValue(0);
  const lightRays = useSharedValue(0);

  useEffect(() => {
    // Sequence: Text appears, then fades as we transition
    textOpacity.value = withDelay(
      500,
      withSequence(
        withTiming(1, { duration: ANIMATION.medium }),
        withDelay(1500, withTiming(0, { duration: ANIMATION.slow }))
      )
    );

    // Green overlay builds up
    greenOverlay.value = withDelay(
      2000,
      withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.cubic) })
    );

    // Light rays appear
    lightRays.value = withDelay(
      3000,
      withTiming(1, { duration: 1500 })
    );

    // Complete transition
    fadeProgress.value = withDelay(
      4500,
      withTiming(1, { duration: ANIMATION.slow }, () => {
        // Trigger navigation after animation
      })
    );

    // Call onComplete after full animation
    const timer = setTimeout(onComplete, 5500);
    return () => clearTimeout(timer);
  }, []);

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: (1 - textOpacity.value) * 20 }],
  }));

  const greenStyle = useAnimatedStyle(() => ({
    opacity: greenOverlay.value * 0.6,
  }));

  const rayStyle = useAnimatedStyle(() => ({
    opacity: lightRays.value * 0.4,
    transform: [{ scale: 1 + lightRays.value * 0.2 }],
  }));

  const leavesStyle = useAnimatedStyle(() => ({
    opacity: greenOverlay.value,
    transform: [
      { translateY: (1 - greenOverlay.value) * 50 },
      { scale: 0.8 + greenOverlay.value * 0.2 },
    ],
  }));

  return (
    <View style={styles.container}>
      {/* Base dark background */}
      <View style={styles.base} />

      {/* Green overlay - fading into greenery */}
      <Animated.View style={[styles.greenOverlay, greenStyle]} />

      {/* Light rays from above */}
      <Animated.View style={[styles.lightRays, rayStyle]}>
        <View style={styles.ray1} />
        <View style={styles.ray2} />
        <View style={styles.ray3} />
      </Animated.View>

      {/* Leaves/foliage appearing from edges */}
      <Animated.View style={[styles.leaves, leavesStyle]}>
        <Text style={styles.leafEmoji}>🌿</Text>
        <Text style={[styles.leafEmoji, styles.leafLeft]}>🍃</Text>
        <Text style={[styles.leafEmoji, styles.leafRight]}>🌿</Text>
        <Text style={[styles.leafEmoji, styles.leafBottom]}>🌱</Text>
      </Animated.View>

      {/* Walking text */}
      <Animated.View style={[styles.textContainer, textStyle]}>
        <Text style={styles.walkingText}>Walking into the garden...</Text>
        <Text style={styles.subText}>Eden awaits</Text>
      </Animated.View>

      {/* Path visual */}
      <Animated.View style={[styles.path, greenStyle]}>
        <View style={styles.pathLine} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: width,
    height: height,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  base: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.darkGradientStart,
  },
  greenOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.edenGreen,
  },
  lightRays: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.6,
    alignItems: 'center',
  },
  ray1: {
    position: 'absolute',
    width: 100,
    height: height * 0.5,
    backgroundColor: COLORS.edenGold,
    opacity: 0.2,
    transform: [{ rotate: '-15deg' }, { translateX: -50 }],
  },
  ray2: {
    position: 'absolute',
    width: 80,
    height: height * 0.6,
    backgroundColor: COLORS.edenGold,
    opacity: 0.15,
    transform: [{ rotate: '0deg' }],
  },
  ray3: {
    position: 'absolute',
    width: 100,
    height: height * 0.5,
    backgroundColor: COLORS.edenGold,
    opacity: 0.2,
    transform: [{ rotate: '15deg' }, { translateX: 50 }],
  },
  leaves: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  leafEmoji: {
    fontSize: 60,
    position: 'absolute',
  },
  leafLeft: {
    left: SPACING.lg,
    top: '30%',
    transform: [{ rotate: '-30deg' }],
  },
  leafRight: {
    right: SPACING.lg,
    top: '40%',
    transform: [{ rotate: '30deg' }],
  },
  leafBottom: {
    bottom: '25%',
  },
  textContainer: {
    alignItems: 'center',
    zIndex: 10,
  },
  walkingText: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.xl,
    ...FONTS.medium,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  subText: {
    color: COLORS.edenGold,
    fontSize: FONT_SIZES.display,
    ...FONTS.bold,
    textAlign: 'center',
    letterSpacing: 4,
  },
  path: {
    position: 'absolute',
    bottom: 0,
    width: width,
    height: height * 0.3,
    alignItems: 'center',
  },
  pathLine: {
    width: 60,
    height: '100%',
    backgroundColor: 'rgba(139, 90, 43, 0.3)', // Brown path
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
});
