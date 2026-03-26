import React, { useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { TopAppBar, ProgressBar, ScoreBubble } from '../../components/common';
import { QuestionBubble } from '../../components/games/QuestionBubble';
import { AnswerGrid } from '../../components/games/AnswerGrid';
import { generateDoubleTrouble, DoubleTroubleQuestion } from '../../engines';
import { useGame } from '../../hooks/useGame';
import { useGameContext } from '../../context/GameContext';
import { Colors } from '../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'DoubleTrouble'>;

export const DoubleTroubleScreen: React.FC<Props> = ({ navigation, route }) => {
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
    mode: 'doubleTrouble',
    level,
    generateQuestion: generateDoubleTrouble,
    onRoundComplete,
  });

  useEffect(() => {
    startGame();
  }, []);

  const q = question as DoubleTroubleQuestion;

  return (
    <SafeAreaView style={styles.safe}>
      <TopAppBar onSettingsPress={() => navigation.navigate('Settings')} />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <Text style={styles.title}>🎯 Çift Bela!</Text>

        {/* Progress */}
        <View style={styles.progressRow}>
          <Text style={styles.questionLabel}>{questionNumber}/{totalQuestions}</Text>
          <Text style={styles.scoreLabel}>Puan: {score}</Text>
        </View>
        <ProgressBar progress={progress} color={Colors.primaryContainer} />

        {/* Mascot */}
        <View style={styles.mascotArea}>
          <Text style={styles.mascotEmoji}>🤖</Text>
        </View>

        {/* Question Bubble */}
        <View style={styles.bubbleArea}>
          <ScoreBubble points={lastPoints} visible={showFeedback && isCorrect} />
          <QuestionBubble>
            <Text style={styles.questionText}>
              <Text style={{ color: Colors.secondary }}>{q.operandA} × {q.operandB}</Text> = ?
            </Text>
          </QuestionBubble>
        </View>

        {/* Feedback */}
        {showFeedback && (
          <Text style={[styles.feedback, isCorrect ? styles.feedbackCorrect : styles.feedbackWrong]}>
            {isCorrect ? '🎉 Harika!' : `❌ Cevap: ${q.correctAnswer}`}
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
    color: Colors.primary,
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
  mascotArea: {
    alignItems: 'center',
    marginVertical: 16,
  },
  mascotEmoji: {
    fontSize: 80,
  },
  bubbleArea: {
    alignItems: 'center',
    marginBottom: 20,
    position: 'relative',
  },
  questionText: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 28,
    fontWeight: '800',
    color: Colors.onSurface,
    textAlign: 'center',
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
});
