import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Dimensions,
  PanResponder,
  TouchableOpacity,
} from 'react-native';
import Animated, {
  FadeIn,
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { COLORS, FONT_SIZES, FONTS, SPACING, ANIMATION } from '../constants/theme';

const { width } = Dimensions.get('window');
const CANVAS_SIZE = width - SPACING.xl * 2;

interface PaintingGameProps {
  onComplete: () => void;
}

// Simple cross/shepherd's staff outline for demo
const OUTLINE_PATH = `
  M ${CANVAS_SIZE * 0.5} ${CANVAS_SIZE * 0.15}
  L ${CANVAS_SIZE * 0.5} ${CANVAS_SIZE * 0.85}
  M ${CANVAS_SIZE * 0.3} ${CANVAS_SIZE * 0.35}
  L ${CANVAS_SIZE * 0.7} ${CANVAS_SIZE * 0.35}
`;

export default function PaintingGame({ onComplete }: PaintingGameProps) {
  const [phase, setPhase] = useState<'intro' | 'outline' | 'color' | 'done'>('intro');
  const [paths, setPaths] = useState<string[]>([]);
  const [currentPath, setCurrentPath] = useState('');
  const [color, setColor] = useState(COLORS.textPrimary);

  const fillProgress = useSharedValue(0);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) => {
        const { locationX, locationY } = evt.nativeEvent;
        setCurrentPath(`M ${locationX} ${locationY}`);
      },
      onPanResponderMove: (evt) => {
        const { locationX, locationY } = evt.nativeEvent;
        setCurrentPath((prev) => `${prev} L ${locationX} ${locationY}`);
      },
      onPanResponderRelease: () => {
        if (currentPath) {
          setPaths((prev) => [...prev, currentPath]);
          setCurrentPath('');
        }
      },
    })
  ).current;

  const handleStart = () => {
    setPhase('outline');
  };

  const handleAddColor = () => {
    setPhase('color');
    setColor(COLORS.gold);
    fillProgress.value = withTiming(1, { duration: 1500 });
  };

  const handleComplete = () => {
    setPhase('done');
    setTimeout(onComplete, 1000);
  };

  const fillStyle = useAnimatedStyle(() => ({
    opacity: fillProgress.value * 0.3,
  }));

  if (phase === 'intro') {
    return (
      <Animated.View entering={FadeIn} style={styles.container}>
        <Text style={styles.title}>Let's Paint</Text>
        <Text style={styles.instruction}>
          You'll sketch an outline, then add colour.
        </Text>
        <TouchableOpacity style={styles.button} onPress={handleStart}>
          <Text style={styles.buttonText}>Start Painting</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  }

  return (
    <Animated.View entering={FadeIn} style={styles.container}>
      <Text style={styles.phaseLabel}>
        {phase === 'outline' ? 'Draw the outline' : phase === 'color' ? 'Adding colour...' : 'Beautiful!'}
      </Text>

      <View style={styles.canvasContainer} {...panResponder.panHandlers}>
        <Svg width={CANVAS_SIZE} height={CANVAS_SIZE} style={styles.canvas}>
          {/* Background fill that appears when coloring */}
          <Animated.View style={fillStyle}>
            <Rect
              x={CANVAS_SIZE * 0.25}
              y={CANVAS_SIZE * 0.1}
              width={CANVAS_SIZE * 0.5}
              height={CANVAS_SIZE * 0.8}
              fill={COLORS.gold}
              opacity={0.2}
              rx={10}
            />
          </Animated.View>

          {/* Guide outline (faint) */}
          <Path
            d={OUTLINE_PATH}
            stroke={COLORS.textMuted}
            strokeWidth={2}
            strokeDasharray="5,5"
            fill="none"
            opacity={0.3}
          />

          {/* User drawn paths */}
          {paths.map((path, index) => (
            <Path
              key={index}
              d={path}
              stroke={phase === 'color' ? COLORS.gold : COLORS.textPrimary}
              strokeWidth={4}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

          {/* Current path being drawn */}
          {currentPath && (
            <Path
              d={currentPath}
              stroke={color}
              strokeWidth={4}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </Svg>
      </View>

      <View style={styles.controls}>
        {phase === 'outline' && paths.length > 0 && (
          <TouchableOpacity style={styles.button} onPress={handleAddColor}>
            <Text style={styles.buttonText}>Add Colour</Text>
          </TouchableOpacity>
        )}
        {phase === 'color' && (
          <Animated.View entering={FadeInUp.delay(1500)}>
            <TouchableOpacity style={styles.button} onPress={handleComplete}>
              <Text style={styles.buttonText}>Done</Text>
            </TouchableOpacity>
          </Animated.View>
        )}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.xxl,
    ...FONTS.bold,
    marginBottom: SPACING.md,
  },
  instruction: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.body,
    ...FONTS.regular,
    textAlign: 'center',
    marginBottom: SPACING.xl,
    lineHeight: FONT_SIZES.body * 1.5,
  },
  phaseLabel: {
    color: COLORS.gold,
    fontSize: FONT_SIZES.lg,
    ...FONTS.semibold,
    marginBottom: SPACING.md,
    letterSpacing: 1,
  },
  canvasContainer: {
    width: CANVAS_SIZE,
    height: CANVAS_SIZE,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: COLORS.textMuted,
    overflow: 'hidden',
  },
  canvas: {
    backgroundColor: 'transparent',
  },
  controls: {
    marginTop: SPACING.xl,
    alignItems: 'center',
  },
  button: {
    backgroundColor: COLORS.gold,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: 12,
  },
  buttonText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.body,
    ...FONTS.semibold,
  },
});
