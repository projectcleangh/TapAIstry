import React, { useState } from 'react';
import {
  TextInput,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import Animated, { FadeInUp, FadeIn } from 'react-native-reanimated';
import { COLORS, FONT_SIZES, FONTS, SPACING, ANIMATION } from '../constants/theme';

interface StyledTextInputProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  onSubmit?: () => void;
  onSkip?: () => void;
  multiline?: boolean;
  maxLength?: number;
  label?: string;
}

export default function StyledTextInput({
  placeholder = 'Type your answer...',
  value,
  onChangeText,
  onSubmit,
  onSkip,
  multiline = true,
  maxLength = 500,
  label,
}: StyledTextInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <Animated.View
      entering={FadeInUp.duration(ANIMATION.medium)}
      style={styles.container}
    >
      {label && <Text style={styles.label}>{label}</Text>}

      <View style={[styles.inputContainer, isFocused && styles.inputFocused]}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={COLORS.textMuted}
          value={value}
          onChangeText={onChangeText}
          multiline={multiline}
          maxLength={maxLength}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          textAlignVertical="top"
        />
      </View>

      <View style={styles.actions}>
        {onSkip && (
          <TouchableOpacity style={styles.skipButton} onPress={onSkip}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        )}
        {onSubmit && (
          <TouchableOpacity
            style={[styles.submitButton, !value.trim() && styles.submitDisabled]}
            onPress={onSubmit}
            disabled={!value.trim()}
          >
            <Text style={styles.submitText}>Continue</Text>
          </TouchableOpacity>
        )}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    ...FONTS.medium,
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  inputContainer: {
    borderWidth: 2,
    borderColor: COLORS.textMuted,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    minHeight: 120,
  },
  inputFocused: {
    borderColor: COLORS.gold,
  },
  input: {
    padding: SPACING.md,
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.body,
    ...FONTS.regular,
    minHeight: 100,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
  },
  skipButton: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
  },
  skipText: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.body,
    ...FONTS.medium,
  },
  submitButton: {
    backgroundColor: COLORS.gold,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: 12,
  },
  submitDisabled: {
    backgroundColor: COLORS.textMuted,
    opacity: 0.5,
  },
  submitText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.body,
    ...FONTS.semibold,
  },
});
