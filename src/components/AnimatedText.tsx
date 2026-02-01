import React, { useEffect } from 'react';
import { Text, StyleSheet, TextStyle, StyleProp } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSpring,
  Easing,
} from 'react-native-reanimated';
import { COLORS, FONT_SIZES, FONTS, ANIMATION } from '../constants/theme';
import { useAppStore } from '../store/appStore';

interface AnimatedTextProps {
  children: string;
  style?: StyleProp<TextStyle>;
  delay?: number;
  duration?: number;
  animation?: 'fadeIn' | 'fadeInUp' | 'fadeInDown' | 'scale' | 'typewriter';
  bold?: boolean;
  size?: 'body' | 'lg' | 'xl' | 'xxl' | 'display' | 'hero';
}

export default function AnimatedText({
  children,
  style,
  delay = 0,
  duration = ANIMATION.medium,
  animation = 'fadeInUp',
  bold = false,
  size = 'body',
}: AnimatedTextProps) {
  const { reduceMotion } = useAppStore((state) => state.accessibility);

  const opacity = useSharedValue(reduceMotion ? 1 : 0);
  const translateY = useSharedValue(reduceMotion ? 0 : 30);
  const scale = useSharedValue(reduceMotion ? 1 : 0.8);

  useEffect(() => {
    if (reduceMotion) return;

    if (animation === 'fadeIn' || animation === 'fadeInUp' || animation === 'fadeInDown') {
      opacity.value = withDelay(delay, withTiming(1, { duration, easing: Easing.out(Easing.cubic) }));
    }

    if (animation === 'fadeInUp') {
      translateY.value = withDelay(delay, withSpring(0, ANIMATION.spring));
    } else if (animation === 'fadeInDown') {
      translateY.value = withDelay(delay, withSpring(0, ANIMATION.spring));
    }

    if (animation === 'scale') {
      opacity.value = withDelay(delay, withTiming(1, { duration }));
      scale.value = withDelay(delay, withSpring(1, ANIMATION.spring));
    }
  }, [animation, delay, duration, reduceMotion]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [
        { translateY: translateY.value },
        { scale: scale.value },
      ],
    };
  });

  const textStyle = [
    styles.text,
    styles[size],
    bold && styles.bold,
    style,
  ];

  if (reduceMotion) {
    return <Text style={textStyle}>{children}</Text>;
  }

  return (
    <Animated.Text style={[textStyle, animatedStyle]}>
      {children}
    </Animated.Text>
  );
}

const styles = StyleSheet.create({
  text: {
    color: COLORS.textPrimary,
    ...FONTS.regular,
    textAlign: 'center',
  },
  bold: {
    ...FONTS.bold,
  },
  body: {
    fontSize: FONT_SIZES.body,
    lineHeight: FONT_SIZES.body * 1.6,
  },
  lg: {
    fontSize: FONT_SIZES.lg,
    lineHeight: FONT_SIZES.lg * 1.5,
  },
  xl: {
    fontSize: FONT_SIZES.xl,
    lineHeight: FONT_SIZES.xl * 1.4,
  },
  xxl: {
    fontSize: FONT_SIZES.xxl,
    lineHeight: FONT_SIZES.xxl * 1.3,
  },
  display: {
    fontSize: FONT_SIZES.display,
    lineHeight: FONT_SIZES.display * 1.2,
  },
  hero: {
    fontSize: FONT_SIZES.hero,
    lineHeight: FONT_SIZES.hero * 1.1,
  },
});
