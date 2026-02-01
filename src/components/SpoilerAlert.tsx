import React, { useEffect } from 'react';
import { StyleSheet, View, Text, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
  Easing,
  FadeIn,
} from 'react-native-reanimated';
import { COLORS, FONT_SIZES, FONTS, SPACING, ANIMATION } from '../constants/theme';

const { width } = Dimensions.get('window');

interface SpoilerAlertProps {
  lines: string[];
}

export default function SpoilerAlert({ lines }: SpoilerAlertProps) {
  // Flashing animation for "SPOILER ALERT"
  const flash = useSharedValue(1);
  const scale = useSharedValue(0.8);
  const rotate = useSharedValue(-2);

  useEffect(() => {
    // Create flashing effect
    flash.value = withRepeat(
      withSequence(
        withTiming(0.3, { duration: 200 }),
        withTiming(1, { duration: 200 })
      ),
      6, // Flash 6 times
      false
    );

    // Scale up with bounce
    scale.value = withDelay(
      100,
      withSequence(
        withTiming(1.1, { duration: 200, easing: Easing.out(Easing.back(2)) }),
        withTiming(1, { duration: 150 })
      )
    );

    // Slight rotation for playful energy
    rotate.value = withRepeat(
      withSequence(
        withTiming(2, { duration: 100 }),
        withTiming(-2, { duration: 100 })
      ),
      3,
      false
    );
  }, []);

  const flashStyle = useAnimatedStyle(() => ({
    opacity: flash.value,
    transform: [{ scale: scale.value }, { rotate: `${rotate.value}deg` }],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.alertContainer, flashStyle]}>
        <View style={styles.alertBackground}>
          <Text style={styles.alertText}>SPOILER ALERT</Text>
        </View>
        <View style={styles.emoji}>
          <Text style={styles.emojiText}>⚠️</Text>
        </View>
      </Animated.View>

      <View style={styles.linesContainer}>
        {lines.map((line, index) => (
          <Animated.Text
            key={index}
            entering={FadeIn.delay(1200 + index * 500).duration(ANIMATION.medium)}
            style={styles.line}
          >
            {line}
          </Animated.Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  alertContainer: {
    marginBottom: SPACING.xl,
    alignItems: 'center',
  },
  alertBackground: {
    backgroundColor: COLORS.accent,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: 8,
    transform: [{ skewX: '-5deg' }],
  },
  alertText: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.xxl,
    ...FONTS.bold,
    letterSpacing: 4,
    transform: [{ skewX: '5deg' }], // Counter the skew
  },
  emoji: {
    position: 'absolute',
    top: -20,
    right: -20,
  },
  emojiText: {
    fontSize: 40,
  },
  linesContainer: {
    alignItems: 'center',
    marginTop: SPACING.lg,
  },
  line: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.xl,
    ...FONTS.medium,
    textAlign: 'center',
    marginVertical: SPACING.md,
    lineHeight: FONT_SIZES.xl * 1.5,
  },
});
