import React, { useState, useCallback } from 'react';
import { StyleSheet, View, Text, Dimensions, ScrollView, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, {
  FadeIn,
  FadeInUp,
  FadeOut,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  withSpring,
  Easing,
} from 'react-native-reanimated';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useAppStore } from '../store/appStore';
import {
  GENESIS_1_26_28,
  GENESIS_2_1,
  GENESIS_2_8,
  GENESIS_2_9,
  GENESIS_2_15,
  GENESIS_2_16_17,
  GENESIS_2_18,
  CS_LEWIS_QUOTE,
  CS_LEWIS_ATTRIBUTION,
  EDEN_CONTENT,
} from '../constants/content';
import { COLORS, FONT_SIZES, FONTS, SPACING, ANIMATION } from '../constants/theme';
import FullScreenContainer from '../components/FullScreenContainer';
import AnimatedText from '../components/AnimatedText';

const { width, height } = Dimensions.get('window');

type EdenScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Eden'>;
};

type EdenStep =
  | 'scriptureIntro'
  | 'genesis1'
  | 'commentary'
  | 'centerQuestion'
  | 'filling'
  | 'lightDarkness'
  | 'provocation'
  | 'climaxScale'
  | 'crescendo'
  | 'day7'
  | 'edenDefinition'
  | 'treesSpringUp'
  | 'whereDoYouLive'
  | 'tabernacle'
  | 'reelBack'
  | 'cautionary'
  | 'csLewis'
  | 'purpose'
  | 'command'
  | 'discoBall'
  | 'helper'
  | 'purposeRecap'
  | 'discoBallBreaks'
  | 'transition';

export default function EdenScreen({ navigation }: EdenScreenProps) {
  const [step, setStep] = useState<EdenStep>('scriptureIntro');
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [locationInput, setLocationInput] = useState('');
  const [showCenterAnswer, setShowCenterAnswer] = useState(false);
  const [showClimaxReveal, setShowClimaxReveal] = useState(false);

  const { setCreationClimaxAnswer, completeSection } = useAppStore();

  const nextStep = useCallback(() => {
    const steps: EdenStep[] = [
      'scriptureIntro', 'genesis1', 'commentary', 'centerQuestion', 'filling',
      'lightDarkness', 'provocation', 'climaxScale', 'crescendo', 'day7',
      'edenDefinition', 'treesSpringUp', 'whereDoYouLive', 'tabernacle',
      'reelBack', 'cautionary', 'csLewis', 'purpose', 'command', 'discoBall',
      'helper', 'purposeRecap', 'discoBallBreaks', 'transition'
    ];
    const currentIndex = steps.indexOf(step);
    if (currentIndex < steps.length - 1) {
      setStep(steps[currentIndex + 1]);
    }
  }, [step]);

  const handleDaySelect = (day: number) => {
    setSelectedDay(day);
    setCreationClimaxAnswer(day);
    setTimeout(() => {
      setShowClimaxReveal(true);
      setTimeout(nextStep, 2000);
    }, 500);
  };

  const handleCenterReveal = () => {
    setShowCenterAnswer(true);
    setTimeout(nextStep, 2000);
  };

  // Render different steps
  const renderStep = () => {
    switch (step) {
      case 'scriptureIntro':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.edenGreen, COLORS.darkGradientEnd]}
            onTap={nextStep}
          >
            <View style={styles.centered}>
              <AnimatedText size="display" bold>EDEN</AnimatedText>
              <AnimatedText delay={500} size="lg" style={styles.subtitle}>
                Genesis 1-3
              </AnimatedText>
              <AnimatedText delay={1000} style={styles.hint}>
                Tap to begin reading
              </AnimatedText>
            </View>
          </FullScreenContainer>
        );

      case 'genesis1':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.edenGreen, COLORS.darkGradientEnd]}
            onSwipeUp={nextStep}
          >
            <ScrollView
              style={styles.scriptureScroll}
              contentContainerStyle={styles.scriptureContent}
              showsVerticalScrollIndicator={false}
            >
              <AnimatedText size="lg" bold delay={0}>
                Genesis 1:26-28
              </AnimatedText>
              <Animated.Text
                entering={FadeInUp.delay(300)}
                style={[styles.scripture, styles.boldScripture]}
              >
                {GENESIS_1_26_28}
              </Animated.Text>
            </ScrollView>
          </FullScreenContainer>
        );

      case 'commentary':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.edenGreen, COLORS.darkGradientEnd]}
            onSwipeUp={nextStep}
          >
            <View style={styles.centered}>
              {EDEN_CONTENT.opening.lines.map((line, index) => (
                <AnimatedText
                  key={index}
                  size={index === 2 ? 'xxl' : 'lg'}
                  bold={index === 2}
                  delay={index * 800}
                  style={index === 2 ? styles.fillingText : undefined}
                >
                  {line}
                </AnimatedText>
              ))}
            </View>
          </FullScreenContainer>
        );

      case 'centerQuestion':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.edenGreen, COLORS.darkGradientEnd]}
            onTap={handleCenterReveal}
            showSwipeIndicator={false}
          >
            <View style={styles.centered}>
              <AnimatedText size="xl">{EDEN_CONTENT.centerQuestion}</AnimatedText>
              {showCenterAnswer && (
                <Animated.Text
                  entering={FadeIn.duration(ANIMATION.slow)}
                  style={styles.revealAnswer}
                >
                  {EDEN_CONTENT.centerAnswer}
                </Animated.Text>
              )}
              {!showCenterAnswer && (
                <AnimatedText delay={1000} style={styles.hint}>
                  Tap to reveal
                </AnimatedText>
              )}
            </View>
          </FullScreenContainer>
        );

      case 'filling':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.edenGreen, COLORS.darkGradientEnd]}
            onSwipeUp={nextStep}
          >
            <ScrollView
              style={styles.scriptureScroll}
              contentContainerStyle={styles.scriptureContent}
            >
              <AnimatedText size="lg" bold>Genesis 1:26-28</AnimatedText>
              <Animated.Text entering={FadeIn.delay(300)} style={styles.scripture}>
                {GENESIS_1_26_28}
              </Animated.Text>
              <AnimatedText delay={1000} size="lg" style={styles.commentary}>
                You are made in God's image
              </AnimatedText>
            </ScrollView>
          </FullScreenContainer>
        );

      case 'lightDarkness':
        return (
          <FullScreenContainer showSwipeIndicator={false}>
            <View style={styles.splitContainer}>
              <Animated.View
                entering={FadeIn.delay(0)}
                style={styles.lightSide}
              >
                <Text style={styles.splitText}>LIGHT</Text>
              </Animated.View>
              <Animated.View
                entering={FadeIn.delay(500)}
                style={styles.darkSide}
              >
                <Text style={styles.splitText}>DARKNESS</Text>
              </Animated.View>
            </View>
            <TouchableOpacity style={styles.continueButton} onPress={nextStep}>
              <Text style={styles.continueText}>Continue</Text>
            </TouchableOpacity>
          </FullScreenContainer>
        );

      case 'provocation':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.darkGradientStart, COLORS.darkGradientEnd]}
            onSwipeUp={nextStep}
          >
            <View style={styles.centered}>
              {EDEN_CONTENT.thoughtProvocation.lines.map((line, index) => (
                <AnimatedText
                  key={index}
                  size="xl"
                  delay={index * 1200}
                  style={styles.provocationText}
                >
                  {line}
                </AnimatedText>
              ))}
            </View>
          </FullScreenContainer>
        );

      case 'climaxScale':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.edenGreen, COLORS.darkGradientEnd]}
            showSwipeIndicator={false}
          >
            <View style={styles.centered}>
              <AnimatedText size="lg" style={styles.scaleQuestion}>
                {EDEN_CONTENT.climaxQuestion}
              </AnimatedText>
              <View style={styles.scaleContainer}>
                {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                  <TouchableOpacity
                    key={day}
                    style={[
                      styles.dayOption,
                      selectedDay === day && styles.daySelected,
                      showClimaxReveal && day === 7 && styles.dayCorrect,
                    ]}
                    onPress={() => handleDaySelect(day)}
                    disabled={showClimaxReveal}
                  >
                    <Text
                      style={[
                        styles.dayText,
                        selectedDay === day && styles.dayTextSelected,
                        showClimaxReveal && day === 7 && styles.dayTextCorrect,
                      ]}
                    >
                      Day {day}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              {showClimaxReveal && (
                <AnimatedText size="xl" bold delay={0} style={styles.climaxReveal}>
                  {EDEN_CONTENT.climaxReveal}
                </AnimatedText>
              )}
            </View>
          </FullScreenContainer>
        );

      case 'crescendo':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.edenGreen, COLORS.darkGradientEnd]}
            onSwipeUp={nextStep}
          >
            <View style={styles.centered}>
              {EDEN_CONTENT.crescendo.map((line, index) => (
                <AnimatedText
                  key={index}
                  size={index === 2 ? 'xxl' : 'xl'}
                  bold={index === 2}
                  delay={index * 1000}
                  style={index === 2 ? styles.crescendoFinal : undefined}
                >
                  {line}
                </AnimatedText>
              ))}
            </View>
          </FullScreenContainer>
        );

      case 'day7':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.edenGreen, COLORS.darkGradientEnd]}
            onSwipeUp={nextStep}
          >
            <ScrollView
              style={styles.scriptureScroll}
              contentContainerStyle={styles.scriptureContent}
            >
              <AnimatedText size="lg" bold>Genesis 2:1</AnimatedText>
              <Animated.Text entering={FadeIn.delay(300)} style={styles.scripture}>
                {GENESIS_2_1}
              </Animated.Text>
              {EDEN_CONTENT.day7Reflection.slice(0, 4).map((line, index) => (
                <AnimatedText
                  key={index}
                  delay={600 + index * 500}
                  style={styles.reflection}
                >
                  {line}
                </AnimatedText>
              ))}
            </ScrollView>
          </FullScreenContainer>
        );

      case 'edenDefinition':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.edenGreen, COLORS.darkGradientEnd]}
            onSwipeUp={nextStep}
          >
            <View style={styles.centered}>
              <AnimatedText size="lg" style={styles.reference}>Genesis 2:8</AnimatedText>
              <Animated.View entering={FadeIn.delay(500)} style={styles.dictionaryCard}>
                <Text style={styles.dictionaryWord}>{EDEN_CONTENT.edenDefinition.word}</Text>
                <Text style={styles.dictionaryPronoun}>/ˈiːd(ə)n/</Text>
                <Text style={styles.dictionaryMeaning}>
                  Hebrew: עֵדֶן (ʿēḏen)
                </Text>
                <Text style={styles.dictionaryDefinition}>
                  {EDEN_CONTENT.edenDefinition.note}
                </Text>
              </Animated.View>
            </View>
          </FullScreenContainer>
        );

      case 'treesSpringUp':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.edenGreen, COLORS.edenGreenLight]}
            onSwipeUp={nextStep}
          >
            <View style={styles.centered}>
              <Animated.Text entering={FadeIn} style={styles.treeEmoji}>🌳</Animated.Text>
              <Animated.Text entering={FadeIn.delay(300)} style={styles.treeEmoji}>🌲</Animated.Text>
              <Animated.Text entering={FadeIn.delay(600)} style={styles.treeEmoji}>🌴</Animated.Text>
              <AnimatedText delay={900} size="lg">Trees spring up, producing fruit</AnimatedText>
              <AnimatedText delay={1200} size="xl" bold style={styles.treeOfLife}>
                Tree of Life
              </AnimatedText>
              <Animated.Text entering={FadeIn.delay(1500)} style={styles.waterEmoji}>
                💧 🌊 💧
              </Animated.Text>
            </View>
          </FullScreenContainer>
        );

      case 'whereDoYouLive':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.edenGreen, COLORS.darkGradientEnd]}
            onSwipeUp={nextStep}
          >
            <View style={styles.centered}>
              <AnimatedText size="lg">{EDEN_CONTENT.middleEast.prompt}</AnimatedText>
              <AnimatedText delay={800} size="lg" style={styles.middleEast}>
                {EDEN_CONTENT.middleEast.followUp}
              </AnimatedText>
              <AnimatedText delay={1600} style={styles.oasisDescription}>
                {EDEN_CONTENT.middleEast.description}
              </AnimatedText>
              <Animated.Text entering={FadeIn.delay(2400)} style={styles.desertEmoji}>
                🏜️ → 🌴💧🌿
              </Animated.Text>
            </View>
          </FullScreenContainer>
        );

      case 'tabernacle':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.darkGradientStart, COLORS.primary]}
            onSwipeUp={nextStep}
          >
            <ScrollView style={styles.scriptureScroll} contentContainerStyle={styles.scriptureContent}>
              <AnimatedText size="lg" bold>{EDEN_CONTENT.tabernacle.intro}</AnimatedText>
              <AnimatedText delay={600}>{EDEN_CONTENT.tabernacle.teaser}</AnimatedText>
              <AnimatedText delay={1200} style={styles.tabernacleContext}>
                {EDEN_CONTENT.tabernacle.context}
              </AnimatedText>
              {EDEN_CONTENT.tabernacle.parallels.map((parallel, index) => (
                <AnimatedText
                  key={index}
                  delay={1800 + index * 600}
                  style={styles.parallel}
                >
                  {`• ${parallel}`}
                </AnimatedText>
              ))}
            </ScrollView>
          </FullScreenContainer>
        );

      case 'reelBack':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.edenGreen, COLORS.darkGradientEnd]}
            onSwipeUp={nextStep}
          >
            <View style={styles.centered}>
              {EDEN_CONTENT.reelBack.map((line, index) => (
                <AnimatedText
                  key={index}
                  size="lg"
                  delay={index * 800}
                  bold={index === 0}
                >
                  {line}
                </AnimatedText>
              ))}
            </View>
          </FullScreenContainer>
        );

      case 'cautionary':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.darkGradientStart, COLORS.darkGradientEnd]}
            onSwipeUp={nextStep}
          >
            <View style={styles.centered}>
              <AnimatedText size="lg" bold>A note on reading</AnimatedText>
              {EDEN_CONTENT.cautionaryNote.map((line, index) => (
                <AnimatedText key={index} delay={(index + 1) * 600} style={styles.cautionary}>
                  {line}
                </AnimatedText>
              ))}
            </View>
          </FullScreenContainer>
        );

      case 'csLewis':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.primary, COLORS.darkGradientEnd]}
            onSwipeUp={nextStep}
          >
            <ScrollView style={styles.scriptureScroll} contentContainerStyle={styles.scriptureContent}>
              <Animated.Text entering={FadeIn} style={styles.quoteEmoji}>🦁</Animated.Text>
              <Animated.Text entering={FadeIn.delay(300)} style={styles.quote}>
                "{CS_LEWIS_QUOTE}"
              </Animated.Text>
              <Animated.Text entering={FadeIn.delay(1500)} style={styles.quoteAttribution}>
                — {CS_LEWIS_ATTRIBUTION}
              </Animated.Text>
            </ScrollView>
          </FullScreenContainer>
        );

      case 'purpose':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.edenGreen, COLORS.darkGradientEnd]}
            onSwipeUp={nextStep}
          >
            <ScrollView style={styles.scriptureScroll} contentContainerStyle={styles.scriptureContent}>
              <AnimatedText size="lg" bold>Our Purpose</AnimatedText>
              <AnimatedText delay={300} size="lg">{EDEN_CONTENT.purpose.summary[0]}</AnimatedText>
              <AnimatedText delay={600} size="lg">Genesis 2:15</AnimatedText>
              <Animated.Text entering={FadeIn.delay(900)} style={styles.scripture}>
                {GENESIS_2_15}
              </Animated.Text>
              {EDEN_CONTENT.purpose.explanation.map((line, index) => (
                <AnimatedText key={index} delay={1200 + index * 500} style={styles.explanation}>
                  {line}
                </AnimatedText>
              ))}
            </ScrollView>
          </FullScreenContainer>
        );

      case 'command':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.darkGradientStart, COLORS.darkGradientEnd]}
            onSwipeUp={nextStep}
          >
            <ScrollView style={styles.scriptureScroll} contentContainerStyle={styles.scriptureContent}>
              <AnimatedText size="lg" bold>Genesis 2:16-17</AnimatedText>
              <Animated.Text entering={FadeIn.delay(300)} style={styles.scripture}>
                {GENESIS_2_16_17}
              </Animated.Text>
              {EDEN_CONTENT.command.slice(0, 4).map((line, index) => (
                <AnimatedText key={index} delay={600 + index * 500} style={styles.commandLine}>
                  {line}
                </AnimatedText>
              ))}
            </ScrollView>
          </FullScreenContainer>
        );

      case 'discoBall':
        return <DiscoBallMoment onComplete={nextStep} />;

      case 'helper':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.edenGreen, COLORS.darkGradientEnd]}
            onSwipeUp={nextStep}
          >
            <ScrollView style={styles.scriptureScroll} contentContainerStyle={styles.scriptureContent}>
              <AnimatedText size="lg" bold>Genesis 2:18</AnimatedText>
              <Animated.Text entering={FadeIn.delay(300)} style={styles.scripture}>
                {GENESIS_2_18}
              </Animated.Text>
              {EDEN_CONTENT.helper.slice(0, 5).map((line, index) => (
                <AnimatedText key={index} delay={600 + index * 400} style={styles.helperLine}>
                  {line}
                </AnimatedText>
              ))}
            </ScrollView>
          </FullScreenContainer>
        );

      case 'purposeRecap':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.edenGreen, COLORS.darkGradientEnd]}
            onSwipeUp={nextStep}
          >
            <View style={styles.centered}>
              <AnimatedText size="xl" bold>Purpose Recap</AnimatedText>
              {EDEN_CONTENT.purposeRecap.map((item, index) => (
                <AnimatedText
                  key={index}
                  size="lg"
                  delay={(index + 1) * 600}
                  style={styles.recapItem}
                >
                  {item}
                </AnimatedText>
              ))}
            </View>
          </FullScreenContainer>
        );

      case 'discoBallBreaks':
        return <DiscoBallBreaks onComplete={nextStep} />;

      case 'transition':
        return (
          <FullScreenContainer
            gradientColors={[COLORS.darkGradientStart, '#1a0a0a']}
            onTap={() => {
              completeSection('eden');
              // For demo, we'll just show completion
            }}
          >
            <View style={styles.centered}>
              <AnimatedText size="xl">{EDEN_CONTENT.transition}</AnimatedText>
              <AnimatedText delay={1000} style={styles.transitionHint}>
                Eden section complete
              </AnimatedText>
            </View>
          </FullScreenContainer>
        );

      default:
        return null;
    }
  };

  return (
    <Animated.View entering={FadeIn} style={styles.container}>
      {renderStep()}
    </Animated.View>
  );
}

// Disco Ball Moment Component - THE big visual moment
function DiscoBallMoment({ onComplete }: { onComplete: () => void }) {
  const ballScale = useSharedValue(0);
  const ballRotate = useSharedValue(0);
  const rayOpacity = useSharedValue(0);

  React.useEffect(() => {
    ballScale.value = withDelay(300, withSpring(1, { damping: 10 }));
    ballRotate.value = withDelay(500, withTiming(360, { duration: 10000, easing: Easing.linear }));
    rayOpacity.value = withDelay(800, withTiming(1, { duration: 1500 }));
  }, []);

  const ballStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: ballScale.value },
      { rotate: `${ballRotate.value}deg` },
    ],
  }));

  const rayStyle = useAnimatedStyle(() => ({
    opacity: rayOpacity.value,
  }));

  return (
    <FullScreenContainer
      gradientColors={[COLORS.primary, COLORS.darkGradientEnd]}
      onSwipeUp={onComplete}
    >
      <View style={styles.discoBallContainer}>
        {/* Light rays */}
        <Animated.View style={[styles.rayContainer, rayStyle]}>
          {[...Array(12)].map((_, i) => (
            <View
              key={i}
              style={[
                styles.ray,
                {
                  transform: [{ rotate: `${i * 30}deg` }],
                },
              ]}
            />
          ))}
        </Animated.View>

        {/* Disco ball */}
        <Animated.View style={[styles.discoBall, ballStyle]}>
          <Text style={styles.discoBallEmoji}>🪩</Text>
        </Animated.View>

        {/* Text */}
        <View style={styles.discoBallText}>
          {EDEN_CONTENT.discoBall.map((line, index) => (
            <AnimatedText
              key={index}
              size={index === 0 ? 'lg' : 'body'}
              delay={2000 + index * 800}
              bold={index === 0}
            >
              {line}
            </AnimatedText>
          ))}
        </View>
      </View>
    </FullScreenContainer>
  );
}

// Disco Ball Breaks Component - powerful visual bookend
function DiscoBallBreaks({ onComplete }: { onComplete: () => void }) {
  const shatterScale = useSharedValue(1);
  const fragments = useSharedValue(0);
  const dimOpacity = useSharedValue(0);

  React.useEffect(() => {
    setTimeout(() => {
      shatterScale.value = withSequence(
        withTiming(1.2, { duration: 200 }),
        withTiming(0.8, { duration: 100 })
      );
      fragments.value = withTiming(1, { duration: 800 });
      dimOpacity.value = withTiming(0.8, { duration: 1500 });
    }, 2000);
  }, []);

  const ballStyle = useAnimatedStyle(() => ({
    transform: [{ scale: shatterScale.value }],
    opacity: 1 - fragments.value,
  }));

  const dimStyle = useAnimatedStyle(() => ({
    opacity: dimOpacity.value,
  }));

  return (
    <FullScreenContainer
      gradientColors={[COLORS.darkGradientStart, '#0a0a0a']}
      onSwipeUp={onComplete}
    >
      <View style={styles.discoBallContainer}>
        <AnimatedText size="xl">But sadly...</AnimatedText>
        <AnimatedText delay={1000} size="lg">
          The disco ball is not how the world is.
        </AnimatedText>

        <Animated.View style={[styles.discoBall, ballStyle]}>
          <Text style={styles.discoBallEmoji}>🪩</Text>
        </Animated.View>

        {/* Dim overlay */}
        <Animated.View style={[styles.dimOverlay, dimStyle]} />

        <Animated.Text entering={FadeIn.delay(3000)} style={styles.brokenEmoji}>
          💔
        </Animated.Text>
      </View>
    </FullScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  subtitle: {
    marginTop: SPACING.md,
    color: COLORS.textSecondary,
  },
  hint: {
    marginTop: SPACING.xl,
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.sm,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  scriptureScroll: {
    flex: 1,
    width: '100%',
  },
  scriptureContent: {
    padding: SPACING.lg,
    paddingTop: SPACING.xxl * 2,
    alignItems: 'center',
  },
  scripture: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.body,
    lineHeight: FONT_SIZES.body * 1.8,
    textAlign: 'center',
    marginVertical: SPACING.lg,
    fontStyle: 'italic',
  },
  boldScripture: {
    ...FONTS.medium,
  },
  fillingText: {
    color: COLORS.edenGold,
    marginTop: SPACING.xl,
  },
  revealAnswer: {
    color: COLORS.gold,
    fontSize: FONT_SIZES.hero,
    ...FONTS.bold,
    marginTop: SPACING.xl,
  },
  commentary: {
    marginTop: SPACING.lg,
    color: COLORS.edenGold,
  },
  splitContainer: {
    flex: 1,
    flexDirection: 'row',
    width: '100%',
  },
  lightSide: {
    flex: 1,
    backgroundColor: '#fffbe6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  darkSide: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  splitText: {
    fontSize: FONT_SIZES.xl,
    ...FONTS.bold,
    color: COLORS.gold,
  },
  continueButton: {
    position: 'absolute',
    bottom: SPACING.xxl,
    alignSelf: 'center',
    backgroundColor: COLORS.gold,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: 12,
  },
  continueText: {
    color: COLORS.primary,
    ...FONTS.semibold,
  },
  provocationText: {
    marginVertical: SPACING.md,
    fontStyle: 'italic',
  },
  scaleQuestion: {
    marginBottom: SPACING.xl,
    textAlign: 'center',
  },
  scaleContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  dayOption: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.textMuted,
    backgroundColor: 'rgba(255,255,255,0.05)',
    margin: SPACING.xs,
  },
  daySelected: {
    borderColor: COLORS.gold,
    backgroundColor: 'rgba(212,175,55,0.2)',
  },
  dayCorrect: {
    borderColor: COLORS.success,
    backgroundColor: 'rgba(74,222,128,0.2)',
  },
  dayText: {
    color: COLORS.textPrimary,
    ...FONTS.medium,
  },
  dayTextSelected: {
    color: COLORS.gold,
  },
  dayTextCorrect: {
    color: COLORS.success,
    ...FONTS.bold,
  },
  climaxReveal: {
    marginTop: SPACING.xl,
    color: COLORS.gold,
  },
  crescendoFinal: {
    marginTop: SPACING.lg,
    color: COLORS.gold,
  },
  reflection: {
    marginTop: SPACING.md,
    textAlign: 'center',
    lineHeight: FONT_SIZES.body * 1.6,
  },
  reference: {
    color: COLORS.textMuted,
    marginBottom: SPACING.lg,
  },
  dictionaryCard: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    padding: SPACING.xl,
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: COLORS.gold,
  },
  dictionaryWord: {
    color: COLORS.gold,
    fontSize: FONT_SIZES.display,
    ...FONTS.bold,
    marginBottom: SPACING.xs,
  },
  dictionaryPronoun: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.body,
    marginBottom: SPACING.md,
  },
  dictionaryMeaning: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.body,
    marginBottom: SPACING.sm,
  },
  dictionaryDefinition: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.lg,
    ...FONTS.semibold,
    marginTop: SPACING.md,
  },
  treeEmoji: {
    fontSize: 60,
    marginBottom: SPACING.sm,
  },
  treeOfLife: {
    color: COLORS.edenGold,
    marginTop: SPACING.lg,
  },
  waterEmoji: {
    fontSize: 40,
    marginTop: SPACING.lg,
  },
  middleEast: {
    marginTop: SPACING.lg,
    fontStyle: 'italic',
  },
  oasisDescription: {
    marginTop: SPACING.lg,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  desertEmoji: {
    fontSize: 40,
    marginTop: SPACING.xl,
  },
  tabernacleContext: {
    marginTop: SPACING.lg,
    marginBottom: SPACING.lg,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  parallel: {
    marginTop: SPACING.md,
    textAlign: 'left',
    alignSelf: 'flex-start',
    paddingLeft: SPACING.md,
  },
  cautionary: {
    marginTop: SPACING.md,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  quoteEmoji: {
    fontSize: 80,
    marginBottom: SPACING.lg,
  },
  quote: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.lg,
    lineHeight: FONT_SIZES.lg * 1.7,
    textAlign: 'center',
    fontStyle: 'italic',
    paddingHorizontal: SPACING.md,
  },
  quoteAttribution: {
    color: COLORS.gold,
    fontSize: FONT_SIZES.body,
    ...FONTS.semibold,
    marginTop: SPACING.xl,
  },
  explanation: {
    marginTop: SPACING.md,
    textAlign: 'center',
    lineHeight: FONT_SIZES.body * 1.6,
  },
  commandLine: {
    marginTop: SPACING.md,
    textAlign: 'center',
  },
  helperLine: {
    marginTop: SPACING.md,
    textAlign: 'center',
  },
  recapItem: {
    marginTop: SPACING.lg,
    color: COLORS.gold,
  },
  transitionHint: {
    marginTop: SPACING.xl,
    color: COLORS.textMuted,
  },
  discoBallContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  rayContainer: {
    position: 'absolute',
    width: 300,
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ray: {
    position: 'absolute',
    width: 4,
    height: 150,
    backgroundColor: COLORS.gold,
    opacity: 0.3,
  },
  discoBall: {
    marginVertical: SPACING.xl,
  },
  discoBallEmoji: {
    fontSize: 120,
  },
  discoBallText: {
    alignItems: 'center',
    marginTop: SPACING.lg,
  },
  dimOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'black',
  },
  brokenEmoji: {
    fontSize: 60,
    marginTop: SPACING.xl,
  },
});
