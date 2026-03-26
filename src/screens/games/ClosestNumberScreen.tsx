import React, { useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { TopAppBar, ProgressBar, StarRating, ScoreBubble } from '../../components/common';
import { AnswerGrid } from '../../components/games/AnswerGrid';
import { generateClosestNumber, ClosestNumberQuestion } from '../../engines';
import { useGame } from '../../hooks/useGame';
import { useGameContext } from '../../context/GameContext';
import { Colors } from '../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'ClosestNumber'>;

export const ClosestNumberScreen: React.FC<Props> = ({ navigation, route }) => {
  const { level } = route.params;
  const { getResult, state } = useGameContext();

  const onRoundComplete = useCallback(() => {
    const result = getResult();
    navigation.replace('LevelComplete', { result });
  }, [navigation, getResult]);

  const {
    question,
    selectedOption,
    showFeedback,
    isCorrect,
    lastPoints,
    score,
    progress,
    questionNumber,
    totalQuestions,
    handleAnswer,
    startGame,
  } = useGame({
    mode: 'closestNumber',
    level,
    generateQuestion: generateClosestNumber,
    onRoundComplete,
  });

  useEffect(() => {
    startGame();
  }, []);

  const q = question as ClosestNumberQuestion;

  return (
    <SafeAreaView style={styles.safe}>
      <TopAppBar onSettingsPress={() => navigation.navigate('Settings')} />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Stars */}
        <StarRating stars={Math.min(3, Math.floor(state.streak / 3))} size={40} />

        {/* Question Card */}
        <View style={styles.questionCard}>
          <ScoreBubble points={lastPoints} visible={showFeedback && isCorrect} />
          <Text style={styles.cardLabel}>KOMŞUYU BUL!</Text>
          <Text style={styles.questionText}>
            Hangi sayı{' '}
            <Text style={styles.targetHighlight}>{q.targetNumber}</Text>
            'e en yakın?
          </Text>
        </View>

        {/* Progress */}
        <View style={styles.progressRow}>
          <Text style={styles.questionLabel}>{questionNumber}/{totalQuestions}</Text>
        </View>

        {/* Feedback */}
        {showFeedback && (
          <Text style={[styles.feedback, isCorrect ? styles.feedbackCorrect : styles.feedbackWrong]}>
            {isCorrect ? '🎯 Tam isabet!' : `❌ En yakın: ${q.correctAnswer}`}
          </Text>
        )}

        {/* Answer Grid */}
        <View style={styles.answerArea}>
          <AnswerGrid
            options={q.options}
            onSelect={handleAnswer}
            selectedValue={selectedOption?.value}
            correctAnswer={q.correctAnswer}
            disabled={showFeedback}
          />
        </View>

        {/* Score Counter */}
        <View style={styles.scoreBar}>
          <View style={styles.scoreIcon}>
            <Text style={{ fontSize: 20 }}>⭐</Text>
          </View>
          <Text style={styles.scoreLabel}>PUAN</Text>
          <Text style={styles.scoreValue}>{score}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.surface },
  container: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 40,
  },
  questionCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 28,
    marginVertical: 20,
    elevation: 6,
    shadowColor: Colors.surfaceContainerHighest,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 0,
    borderBottomWidth: 8,
    borderBottomColor: Colors.surfaceContainerHighest,
    alignItems: 'center',
    position: 'relative',
  },
  cardLabel: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: Colors.onSurfaceVariant,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  questionText: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 26,
    fontWeight: '800',
    color: Colors.onSurface,
    textAlign: 'center',
  },
  targetHighlight: {
    color: Colors.primaryContainer,
    backgroundColor: 'rgba(0,189,253,0.1)',
  },
  progressRow: {
    alignItems: 'center',
    marginBottom: 10,
  },
  questionLabel: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    color: Colors.onSurfaceVariant,
  },
  feedback: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 12,
  },
  feedbackCorrect: { color: Colors.gameGreen },
  feedbackWrong: { color: Colors.error },
  answerArea: {
    marginTop: 8,
  },
  scoreBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surfaceContainerHigh,
    borderRadius: 24,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginTop: 24,
    gap: 12,
    alignSelf: 'center',
  },
  scoreIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.gameGold,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.white,
  },
  scoreLabel: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 16,
    color: Colors.onSurface,
  },
  scoreValue: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 24,
    color: Colors.primary,
  },
});
