import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  FadeInUp,
} from 'react-native-reanimated';
import { COLORS, FONT_SIZES, FONTS, SPACING, ANIMATION } from '../constants/theme';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface MCQOptionProps {
  label: string;
  onPress: () => void;
  selected?: boolean;
  index: number;
  disabled?: boolean;
}

export default function MCQOption({
  label,
  onPress,
  selected = false,
  index,
  disabled = false,
}: MCQOptionProps) {
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withSpring(0.95, ANIMATION.spring);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, ANIMATION.spring);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedTouchable
      entering={FadeInUp.delay(index * 100).duration(ANIMATION.medium)}
      style={[
        styles.option,
        selected && styles.optionSelected,
        disabled && styles.optionDisabled,
        animatedStyle,
      ]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.8}
      disabled={disabled}
    >
      <View style={[styles.circle, selected && styles.circleSelected]}>
        {selected && <View style={styles.circleFill} />}
      </View>
      <Text style={[styles.label, selected && styles.labelSelected]}>
        {label}
      </Text>
    </AnimatedTouchable>
  );
}

const styles = StyleSheet.create({
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: COLORS.textMuted,
    marginVertical: SPACING.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  optionSelected: {
    borderColor: COLORS.gold,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
  },
  optionDisabled: {
    opacity: 0.5,
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.textMuted,
    marginRight: SPACING.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleSelected: {
    borderColor: COLORS.gold,
  },
  circleFill: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.gold,
  },
  label: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.lg,
    ...FONTS.medium,
  },
  labelSelected: {
    color: COLORS.gold,
    ...FONTS.semibold,
  },
});
