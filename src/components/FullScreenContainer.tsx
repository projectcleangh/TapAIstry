import React, { ReactNode } from 'react';
import { StyleSheet, View, Dimensions, StatusBar, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import { COLORS, SPACING } from '../constants/theme';

const { width, height } = Dimensions.get('window');

interface FullScreenContainerProps {
  children: ReactNode;
  gradientColors?: readonly [string, string, ...string[]];
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  onTap?: () => void;
  showSwipeIndicator?: boolean;
}

export default function FullScreenContainer({
  children,
  gradientColors = [COLORS.darkGradientStart, COLORS.darkGradientEnd] as const,
  onSwipeUp,
  onSwipeDown,
  onTap,
  showSwipeIndicator = true,
}: FullScreenContainerProps) {
  const translateY = useSharedValue(0);
  const indicatorOpacity = useSharedValue(1);

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateY.value = event.translationY * 0.3;
    })
    .onEnd((event) => {
      if (event.translationY < -50 && onSwipeUp) {
        runOnJS(onSwipeUp)();
      } else if (event.translationY > 50 && onSwipeDown) {
        runOnJS(onSwipeDown)();
      }
      translateY.value = withSpring(0);
    });

  const tapGesture = Gesture.Tap().onEnd(() => {
    if (onTap) {
      runOnJS(onTap)();
    }
  });

  const composedGesture = Gesture.Race(panGesture, tapGesture);

  const animatedContainerStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <GestureDetector gesture={composedGesture}>
      <View style={styles.container}>
        <StatusBar
          barStyle="light-content"
          backgroundColor="transparent"
          translucent
        />
        <LinearGradient
          colors={gradientColors}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        >
          <Animated.View style={[styles.content, animatedContainerStyle]}>
            {children}
          </Animated.View>

          {showSwipeIndicator && onSwipeUp && (
            <View style={styles.swipeIndicator}>
              <View style={styles.swipeLine} />
              <Animated.Text style={styles.swipeText}>
                Swipe up to continue
              </Animated.Text>
            </View>
          )}
        </LinearGradient>
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    width: width,
    height: height,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || SPACING.xxl : SPACING.xxl,
    paddingBottom: SPACING.xxl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  swipeIndicator: {
    position: 'absolute',
    bottom: SPACING.xl,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  swipeLine: {
    width: 40,
    height: 4,
    backgroundColor: COLORS.textMuted,
    borderRadius: 2,
    marginBottom: SPACING.sm,
  },
  swipeText: {
    color: COLORS.textMuted,
    fontSize: 12,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
});
