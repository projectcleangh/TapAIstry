import React, { useEffect } from 'react';
import { StyleSheet, View, Text, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withTiming,
  withSequence,
  withSpring,
  Easing,
} from 'react-native-reanimated';
import { COLORS, FONT_SIZES, FONTS, SPACING, ANIMATION } from '../constants/theme';

const { width } = Dimensions.get('window');

// A literal picture frame that's "working"/moving - wordplay on "framework"
export default function FrameworkWordplay() {
  const frameScale = useSharedValue(0);
  const frameRotate = useSharedValue(-10);
  const workOpacity = useSharedValue(0);
  const gearRotate = useSharedValue(0);
  const combineOpacity = useSharedValue(0);

  useEffect(() => {
    // Frame appears with bounce
    frameScale.value = withDelay(
      300,
      withSpring(1, { damping: 12, stiffness: 100 })
    );

    // Frame wobbles (it's "working")
    frameRotate.value = withDelay(
      800,
      withSequence(
        withTiming(5, { duration: 300 }),
        withTiming(-5, { duration: 300 }),
        withTiming(3, { duration: 200 }),
        withTiming(0, { duration: 200 })
      )
    );

    // "work" text fades in
    workOpacity.value = withDelay(
      1500,
      withTiming(1, { duration: ANIMATION.medium })
    );

    // Gear rotates continuously
    gearRotate.value = withDelay(
      1500,
      withTiming(360, { duration: 2000, easing: Easing.linear })
    );

    // Combined "framework" appears
    combineOpacity.value = withDelay(
      3000,
      withTiming(1, { duration: ANIMATION.slow })
    );
  }, []);

  const frameStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: frameScale.value },
      { rotate: `${frameRotate.value}deg` },
    ],
  }));

  const workStyle = useAnimatedStyle(() => ({
    opacity: workOpacity.value,
  }));

  const gearStyle = useAnimatedStyle(() => ({
    opacity: workOpacity.value,
    transform: [{ rotate: `${gearRotate.value}deg` }],
  }));

  const combineStyle = useAnimatedStyle(() => ({
    opacity: combineOpacity.value,
  }));

  return (
    <View style={styles.container}>
      {/* Picture Frame */}
      <Animated.View style={[styles.frame, frameStyle]}>
        <View style={styles.frameInner}>
          <View style={styles.frameBorder}>
            <View style={styles.frameContent}>
              <Text style={styles.frameEmoji}>🖼️</Text>
            </View>
          </View>
        </View>
        <Text style={styles.frameLabel}>frame</Text>
      </Animated.View>

      {/* Plus sign */}
      <Animated.Text style={[styles.plus, workStyle]}>+</Animated.Text>

      {/* Work with gear */}
      <Animated.View style={[styles.workContainer, workStyle]}>
        <Animated.Text style={[styles.gear, gearStyle]}>⚙️</Animated.Text>
        <Text style={styles.workLabel}>work</Text>
      </Animated.View>

      {/* Equals */}
      <Animated.Text style={[styles.equals, combineStyle]}>=</Animated.Text>

      {/* Combined Framework */}
      <Animated.View style={[styles.combined, combineStyle]}>
        <Text style={styles.framework}>FRAMEWORK</Text>
        <Text style={styles.description}>
          A structure for understanding the beautiful tapestry of Scripture
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: SPACING.lg,
  },
  frame: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  frameInner: {
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  frameBorder: {
    width: 90,
    height: 90,
    borderWidth: 6,
    borderColor: COLORS.gold,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
  },
  frameContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  frameEmoji: {
    fontSize: 40,
  },
  frameLabel: {
    color: COLORS.gold,
    fontSize: FONT_SIZES.xl,
    ...FONTS.bold,
    marginTop: SPACING.sm,
    letterSpacing: 2,
  },
  plus: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.xxl,
    ...FONTS.bold,
    marginVertical: SPACING.md,
  },
  workContainer: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  gear: {
    fontSize: 50,
    marginBottom: SPACING.xs,
  },
  workLabel: {
    color: COLORS.gold,
    fontSize: FONT_SIZES.xl,
    ...FONTS.bold,
    letterSpacing: 2,
  },
  equals: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.xxl,
    ...FONTS.bold,
    marginVertical: SPACING.md,
  },
  combined: {
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  framework: {
    color: COLORS.gold,
    fontSize: FONT_SIZES.display,
    ...FONTS.bold,
    letterSpacing: 4,
    marginBottom: SPACING.md,
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.body,
    ...FONTS.regular,
    textAlign: 'center',
    lineHeight: FONT_SIZES.body * 1.6,
    maxWidth: width * 0.8,
  },
});
