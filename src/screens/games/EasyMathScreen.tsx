import React, { useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { TopAppBar, ProgressBar, ScoreBubble } from '../../components/common';
import { QuestionCard } from '../../components/games/QuestionCard';
import { AnswerGrid } from '../../components/games/AnswerGrid';
import { generateEasyMath, EasyMathQuestion } from '../../engines';
import { useGame } from '../../hooks/useGame';
import { useGameContext } from '../../context/GameContext';
import { Colors } from '../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'EasyMath'>;

export const EasyMathScreen: React.FC<Props> = ({ navigation, route }) => {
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
    mode: 'easyMath',
    level,
    generateQuestion: generateEasyMath,
    onRoundComplete,
  });

  useEffect(() => {
    startGame();
  }, []);

  const q = question as EasyMathQuestion;

  return (
    <SafeAreaView style={styles.safe}>
      <TopAppBar onSettingsPress={() => navigation.navigate('Settings')} />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Progress Header */}
        <View style={styles.progressHeader}>
          <Text style={styles.levelLabel}>SEVİYE {String(level).padStart(2, '0')}</Text>
          <Text style={styles.progressPercent}>{Math.round(progress * 100)}%</Text>
        </View>
        <ProgressBar progress={progress} color={Colors.secondary} />

        {/* Question Card */}
        <View style={styles.cardArea}>
          <ScoreBubble points={lastPoints} visible={showFeedback && isCorrect} />
          <QuestionCard subtitle="Doğru cevabı dokun!">
            <View style={styles.equation}>
              <Text style={[styles.operand, { color: Colors.primaryContainer }]}>{q.operandA}</Text>
              <Text style={styles.operator}>{q.operator}</Text>
              <Text style={[styles.operand, { color: Colors.secondary }]}>{q.operandB}</Text>
              <Text style={styles.operator}>=</Text>
              <View style={styles.answerBox}>
                <Text style={styles.answerPlaceholder}>?</Text>
              </View>
            </View>
          </QuestionCard>
        </View>

        {/* Feedback */}
        {showFeedback && (
          <Text style={[styles.feedback, isCorrect ? styles.feedbackCorrect : styles.feedbackWrong]}>
            {isCorrect ? '🎉 Harika!' : `❌ Cevap: ${q.correctAnswer}`}
          </Text>
        )}

        {/* Answers */}
        <View style={styles.answerArea}>
          <AnswerGrid
            options={q.options}
            onSelect={handleAnswer}
            selectedValue={selectedOption?.value}
            correctAnswer={q.correctAnswer}
            disabled={showFeedback}
          />
        </View>

        {/* Score footer */}
        <View style={styles.scoreFooter}>
          <Text style={styles.scoreText}>Puan: {score}</Text>
          <Text style={styles.questionNum}>{questionNumber}/{totalQuestions}</Text>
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
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  levelLabel: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 14,
    fontWeight: '800',
    color: Colors.secondary,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  progressPercent: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 14,
    color: Colors.onSurfaceVariant,
  },
  cardArea: {
    marginVertical: 24,
    position: 'relative',
  },
  equation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  operand: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 56,
    fontWeight: '800',
  },
  operator: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 36,
    fontWeight: '800',
    color: Colors.onSurfaceVariant,
  },
  answerBox: {
    width: 72,
    height: 72,
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 3,
    borderStyle: 'dashed',
    borderColor: Colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  answerPlaceholder: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 44,
    fontWeight: '800',
    color: Colors.outlineVariant,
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
  scoreFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
    paddingHorizontal: 8,
  },
  scoreText: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 18,
    color: Colors.primary,
  },
  questionNum: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: Colors.onSurfaceVariant,
  },
});
