import React, { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useSubmitScoreMutation } from './submit-score.hooks';
import { ScoreInput } from './components/ScoreInput';
import { Button, Toast } from '@/shared/components';
import { useTheme } from '@/shared/theme';

const MIN_SCORE = 0;
const MAX_SCORE = 999;

export function SubmitScoreView() {
  const router = useRouter();
  const { colors, spacing, typography } = useTheme();
  const { submit, isSubmitting, submitError, clearError } = useSubmitScoreMutation();
  const [scoreInput, setScoreInput] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = useCallback(async () => {
    const num = scoreInput === '' ? NaN : parseInt(scoreInput, 10);
    if (scoreInput === '' || Number.isNaN(num)) {
      setValidationError('Enter a score');
      return;
    }
    if (num < MIN_SCORE || num > MAX_SCORE) {
      setValidationError(`Score must be between ${MIN_SCORE} and ${MAX_SCORE}`);
      return;
    }
    setValidationError(null);
    clearError();
    const result = await submit(num);
    if (result.success) {
      setScoreInput('');
      router.back();
    }
  }, [scoreInput, submit, clearError, router]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['bottom']}>
      <View
        style={[
          styles.content,
          {
            paddingHorizontal: spacing.lg,
            paddingTop: spacing.md,
            paddingBottom: spacing.xl,
          },
        ]}
      >
        <View
          style={[
            styles.card,
            {
              padding: spacing.lg,
              backgroundColor: colors.surface,
              borderRadius: 16,
            },
          ]}
        >
          <Text
            style={[typography.title, { color: colors.textPrimary, marginBottom: spacing.xxs }]}
          >
            Submit score
          </Text>
          <Text style={[typography.caption, { color: colors.textMuted, marginBottom: spacing.lg }]}>
            Enter a value between {MIN_SCORE} and {MAX_SCORE}. Your rank will update on the
            leaderboard.
          </Text>
          <ScoreInput
            value={scoreInput}
            onChangeText={(text) => {
              setScoreInput(text);
              setValidationError(null);
            }}
            error={validationError}
            placeholder="0"
            editable={!isSubmitting}
          />
          <Button
            title="Submit"
            onPress={handleSubmit}
            loading={isSubmitting}
            disabled={isSubmitting}
            accessibilityLabel="Submit score"
          />
        </View>
      </View>
      <Toast
        message={submitError ?? ''}
        variant="error"
        visible={submitError != null && submitError.length > 0}
        onDismiss={clearError}
        autoHideMs={5000}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { flex: 1 },
  card: {},
});
