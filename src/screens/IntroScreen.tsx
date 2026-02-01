import React, { useState, useCallback } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, {
  FadeIn,
  FadeInUp,
  FadeOut,
  SlideInRight,
  SlideOutLeft,
} from 'react-native-reanimated';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useAppStore } from '../store/appStore';
import { INTRO_CONTENT } from '../constants/content';
import { COLORS, FONT_SIZES, FONTS, SPACING, ANIMATION } from '../constants/theme';

// Components
import FullScreenContainer from '../components/FullScreenContainer';
import AnimatedText from '../components/AnimatedText';
import MCQOption from '../components/MCQOption';
import FrameworkWordplay from '../components/FrameworkWordplay';
import PaintingGame from '../components/PaintingGame';
import JigsawGame from '../components/JigsawGame';
import SpoilerAlert from '../components/SpoilerAlert';
import StyledTextInput from '../components/StyledTextInput';
import EdenTransition from '../components/EdenTransition';

type IntroScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Intro'>;
};

// Steps in the intro flow
type IntroStep =
  | 'welcome'
  | 'whyExperience'
  | 'framework'
  | 'gameChoice'
  | 'paintingGame'
  | 'jigsawGame'
  | 'debrief'
  | 'secondGame'
  | 'spoilerAlert'
  | 'patienceNote'
  | 'seriousNote'
  | 'thresholdQuestion'
  | 'edenTransition';

export default function IntroScreen({ navigation }: IntroScreenProps) {
  const [step, setStep] = useState<IntroStep>('welcome');
  const [thresholdInput, setThresholdInput] = useState('');

  const {
    answers,
    setGameChoice,
    setThresholdAnswer,
    completeGame,
    progress,
  } = useAppStore();

  const nextStep = useCallback(() => {
    const stepOrder: IntroStep[] = [
      'welcome',
      'whyExperience',
      'framework',
      'gameChoice',
      // Game steps are dynamic based on choice
      'debrief',
      'secondGame',
      'spoilerAlert',
      'patienceNote',
      'seriousNote',
      'thresholdQuestion',
      'edenTransition',
    ];

    const currentIndex = stepOrder.indexOf(step);
    if (currentIndex < stepOrder.length - 1) {
      setStep(stepOrder[currentIndex + 1]);
    }
  }, [step]);

  const handleGameChoice = (choice: 'painting' | 'jigsaw' | 'both') => {
    if (choice === 'both') {
      setGameChoice('painting'); // Start with painting
      setStep('paintingGame');
    } else {
      setGameChoice(choice);
      setStep(choice === 'painting' ? 'paintingGame' : 'jigsawGame');
    }
  };

  const handleGameComplete = (game: 'painting' | 'jigsaw') => {
    completeGame(game);
    setStep('debrief');
  };

  const handleSecondGameChoice = (wantsSecondGame: boolean) => {
    if (wantsSecondGame) {
      const otherGame = answers.gameChoice === 'painting' ? 'jigsawGame' : 'paintingGame';
      setStep(otherGame as IntroStep);
    } else {
      setStep('spoilerAlert');
    }
  };

  const handleThresholdSubmit = () => {
    if (thresholdInput.trim()) {
      setThresholdAnswer(thresholdInput.trim());
    }
    setStep('edenTransition');
  };

  const handleThresholdSkip = () => {
    setStep('edenTransition');
  };

  const handleEdenTransitionComplete = () => {
    navigation.replace('Eden');
  };

  // Render different steps
  const renderStep = () => {
    switch (step) {
      case 'welcome':
        return (
          <FullScreenContainer onTap={nextStep}>
            <Animated.View entering={FadeIn.duration(ANIMATION.slow)} style={styles.centered}>
              <Text style={styles.welcomeTitle}>Bible TapAIstry</Text>
              <Text style={styles.welcomeSubtitle}>
                An immersive journey through Scripture
              </Text>
              <Text style={styles.tapHint}>Tap to begin</Text>
            </Animated.View>
          </FullScreenContainer>
        );

      case 'whyExperience':
        return (
          <FullScreenContainer onSwipeUp={nextStep}>
            <View style={styles.centered}>
              <AnimatedText size="xl" bold delay={0}>
                Why This Experience
              </AnimatedText>
              {INTRO_CONTENT.whyThisExperience.lines.map((line, index) => (
                <AnimatedText
                  key={index}
                  delay={(index + 1) * 400}
                  style={styles.bodyText}
                >
                  {line}
                </AnimatedText>
              ))}
            </View>
          </FullScreenContainer>
        );

      case 'framework':
        return (
          <FullScreenContainer onSwipeUp={nextStep}>
            <FrameworkWordplay />
          </FullScreenContainer>
        );

      case 'gameChoice':
        return (
          <FullScreenContainer showSwipeIndicator={false}>
            <View style={styles.centered}>
              <AnimatedText size="lg" delay={0}>
                {INTRO_CONTENT.gameChoice.question}
              </AnimatedText>
              <View style={styles.optionsContainer}>
                <MCQOption
                  label="Paint"
                  onPress={() => handleGameChoice('painting')}
                  index={0}
                />
                <MCQOption
                  label="Jigsaw"
                  onPress={() => handleGameChoice('jigsaw')}
                  index={1}
                />
                <MCQOption
                  label="Both"
                  onPress={() => handleGameChoice('both')}
                  index={2}
                />
              </View>
            </View>
          </FullScreenContainer>
        );

      case 'paintingGame':
        return (
          <FullScreenContainer showSwipeIndicator={false}>
            <PaintingGame onComplete={() => handleGameComplete('painting')} />
          </FullScreenContainer>
        );

      case 'jigsawGame':
        return (
          <FullScreenContainer showSwipeIndicator={false}>
            <JigsawGame onComplete={() => handleGameComplete('jigsaw')} />
          </FullScreenContainer>
        );

      case 'debrief':
        return (
          <FullScreenContainer onSwipeUp={nextStep}>
            <View style={styles.centered}>
              <AnimatedText size="lg" bold delay={0}>
                Why that game?
              </AnimatedText>
              <AnimatedText delay={500} style={styles.bodyText}>
                {answers.gameChoice === 'painting'
                  ? INTRO_CONTENT.paintingDebrief
                  : INTRO_CONTENT.jigsawDebrief}
              </AnimatedText>
              {answers.gameChoice === 'painting' && (
                <AnimatedText delay={1500} style={styles.bodyText}>
                  {INTRO_CONTENT.jigsawDebrief}
                </AnimatedText>
              )}
              {answers.gameChoice === 'jigsaw' && (
                <AnimatedText delay={1500} style={styles.bodyText}>
                  {INTRO_CONTENT.paintingDebrief}
                </AnimatedText>
              )}
            </View>
          </FullScreenContainer>
        );

      case 'secondGame':
        return (
          <FullScreenContainer showSwipeIndicator={false}>
            <View style={styles.centered}>
              <AnimatedText size="lg" delay={0}>
                Want to try the other game?
              </AnimatedText>
              <View style={styles.optionsContainer}>
                <MCQOption
                  label={answers.gameChoice === 'painting' ? 'Try Jigsaw' : 'Try Painting'}
                  onPress={() => handleSecondGameChoice(true)}
                  index={0}
                />
                <MCQOption
                  label="Continue"
                  onPress={() => handleSecondGameChoice(false)}
                  index={1}
                />
              </View>
            </View>
          </FullScreenContainer>
        );

      case 'spoilerAlert':
        return (
          <FullScreenContainer onSwipeUp={nextStep}>
            <SpoilerAlert lines={INTRO_CONTENT.spoilerAlert.lines} />
          </FullScreenContainer>
        );

      case 'patienceNote':
        return (
          <FullScreenContainer onSwipeUp={nextStep}>
            <View style={styles.centered}>
              <AnimatedText size="lg" delay={0} style={styles.bodyText}>
                {INTRO_CONTENT.patienceNote}
              </AnimatedText>
            </View>
          </FullScreenContainer>
        );

      case 'seriousNote':
        return (
          <FullScreenContainer onSwipeUp={nextStep}>
            <View style={styles.centered}>
              <AnimatedText size="lg" bold delay={0}>
                A note
              </AnimatedText>
              {INTRO_CONTENT.seriousNote.lines.map((line, index) => (
                <AnimatedText
                  key={index}
                  delay={(index + 1) * 600}
                  style={styles.bodyText}
                >
                  {line}
                </AnimatedText>
              ))}
              <AnimatedText delay={2000} style={[styles.bodyText, styles.pastoralNote]}>
                {INTRO_CONTENT.seriousNote.pastoralNote}
              </AnimatedText>
            </View>
          </FullScreenContainer>
        );

      case 'thresholdQuestion':
        return (
          <FullScreenContainer showSwipeIndicator={false}>
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              keyboardShouldPersistTaps="handled"
            >
              <AnimatedText size="lg" bold delay={0}>
                A question to ponder
              </AnimatedText>
              <AnimatedText delay={300} style={[styles.bodyText, styles.question]}>
                {INTRO_CONTENT.thresholdQuestion}
              </AnimatedText>
              <Animated.View entering={FadeInUp.delay(800)} style={styles.inputContainer}>
                <StyledTextInput
                  value={thresholdInput}
                  onChangeText={setThresholdInput}
                  onSubmit={handleThresholdSubmit}
                  onSkip={handleThresholdSkip}
                  placeholder="Your thoughts..."
                />
              </Animated.View>
            </ScrollView>
          </FullScreenContainer>
        );

      case 'edenTransition':
        return <EdenTransition onComplete={handleEdenTransitionComplete} />;

      default:
        return null;
    }
  };

  return (
    <Animated.View
      key={step}
      entering={SlideInRight.duration(ANIMATION.medium)}
      exiting={SlideOutLeft.duration(ANIMATION.medium)}
      style={styles.container}
    >
      {renderStep()}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.darkGradientStart,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xxl,
  },
  welcomeTitle: {
    color: COLORS.gold,
    fontSize: FONT_SIZES.hero,
    ...FONTS.bold,
    textAlign: 'center',
    marginBottom: SPACING.md,
    letterSpacing: 2,
  },
  welcomeSubtitle: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.lg,
    ...FONTS.regular,
    textAlign: 'center',
    marginBottom: SPACING.xxl,
  },
  tapHint: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.sm,
    ...FONTS.medium,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  bodyText: {
    marginTop: SPACING.lg,
    textAlign: 'center',
    lineHeight: FONT_SIZES.body * 1.7,
  },
  optionsContainer: {
    width: '100%',
    marginTop: SPACING.xl,
  },
  question: {
    fontStyle: 'italic',
    marginBottom: SPACING.lg,
  },
  inputContainer: {
    width: '100%',
    marginTop: SPACING.lg,
  },
  pastoralNote: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.sm,
    marginTop: SPACING.xl,
  },
});
