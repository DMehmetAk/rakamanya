import React, { useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { TopAppBar, ProgressBar, ScoreBubble } from '../../components/common';
import { QuestionCard } from '../../components/games/QuestionCard';
import { AnswerGrid } from '../../components/games/AnswerGrid';
import { NumberTrain } from '../../components/games/NumberTrain';
import { ScatteredItems } from '../../components/games/ScatteredItems';
import { QuestionBubble } from '../../components/games/QuestionBubble';
import { generateChallengeQuestion, GameQuestion } from '../../engines';
import { useGame } from '../../hooks/useGame';
import { useGameContext } from '../../context/GameContext';
import { Colors } from '../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Challenge'>;

const ChallengeQuestionView: React.FC<{ question: GameQuestion }> = ({ question }) => {
  switch (question.mode) {
    case 'countAndTap':
      return (
        <View>
          <Text style={styles.subTitle}>Kaç tane {question.emoji} var?</Text>
          <ScatteredItems emoji={question.emoji} positions={question.itemPositions} />
        </View>
      );
    case 'doubleTrouble':
      return (
        <QuestionBubble>
          <Text style={styles.questionText}>
            {question.operandA} × {question.operandB} = ?
          </Text>
        </QuestionBubble>
      );
    case 'easyMath':
      return (
        <QuestionCard subtitle="Cevabı bul!">
          <View style={styles.equation}>
            <Text style={[styles.operand, { color: Colors.primaryContainer }]}>{question.operandA}</Text>
            <Text style={styles.operator}>{question.operator}</Text>
            <Text style={[styles.operand, { color: Colors.secondary }]}>{question.operandB}</Text>
            <Text style={styles.operator}>=</Text>
            <Text style={styles.placeholder}>?</Text>
          </View>
        </QuestionCard>
      );
    case 'missingNumber':
      return (
        <View>
          <Text style={styles.subTitle}>Sıradaki sayı ne?</Text>
          <NumberTrain sequence={question.sequence} />
        </View>
      );
    case 'closestNumber':
      return (
        <View style={styles.closestCard}>
          <Text style={styles.subTitle}>
            {question.targetNumber}'e en yakın sayı hangisi?
          </Text>
        </View>
      );
    default:
      return null;
  }
};

export const ChallengeScreen: React.FC<Props> = ({ navigation, route }) => {
  const { level } = route.params;
  const { getResult } = useGameContext();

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
    mode: 'challenge',
    level,
    generateQuestion: generateChallengeQuestion,
    onRoundComplete,
  });

  useEffect(() => {
    startGame();
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <TopAppBar onSettingsPress={() => navigation.navigate('Settings')} />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>🏆 Yarışma Modu</Text>

        <View style={styles.progressRow}>
          <Text style={styles.questionLabel}>{questionNumber}/{totalQuestions}</Text>
          <Text style={styles.scoreLabel}>Puan: {score}</Text>
        </View>
        <ProgressBar progress={progress} color={Colors.tertiary} />

        <View style={styles.questionArea}>
          <ScoreBubble points={lastPoints} visible={showFeedback && isCorrect} />
          <ChallengeQuestionView question={question} />
        </View>

        {showFeedback && (
          <Text style={[styles.feedback, isCorrect ? styles.feedbackCorrect : styles.feedbackWrong]}>
            {isCorrect ? '🎉 Doğru!' : `❌ Cevap: ${question.correctAnswer}`}
          </Text>
        )}

        <AnswerGrid
          options={question.options}
          onSelect={handleAnswer}
          selectedValue={selectedOption?.value}
          correctAnswer={question.correctAnswer}
          disabled={showFeedback}
        />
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
  title: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 32,
    fontWeight: '800',
    color: Colors.tertiary,
    textAlign: 'center',
    marginBottom: 12,
  },
  subTitle: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 22,
    fontWeight: '800',
    color: Colors.onSurface,
    textAlign: 'center',
    marginBottom: 12,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  questionLabel: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    color: Colors.onSurfaceVariant,
  },
  scoreLabel: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    color: Colors.primary,
  },
  questionArea: {
    marginVertical: 20,
    position: 'relative',
  },
  questionText: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 28,
    fontWeight: '800',
    color: Colors.onSurface,
    textAlign: 'center',
  },
  equation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  operand: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 44,
    fontWeight: '800',
  },
  operator: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 28,
    fontWeight: '800',
    color: Colors.onSurfaceVariant,
  },
  placeholder: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 44,
    fontWeight: '800',
    color: Colors.outlineVariant,
  },
  closestCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 24,
    borderBottomWidth: 6,
    borderBottomColor: Colors.surfaceContainerHighest,
    alignItems: 'center',
  },
  feedback: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 12,
  },
  feedbackCorrect: { color: Colors.gameGreen },
  feedbackWrong: { color: Colors.error },
});
