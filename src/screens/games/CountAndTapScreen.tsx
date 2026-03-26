import React, { useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { TopAppBar, ProgressBar, ScoreBubble } from '../../components/common';
import { ScatteredItems } from '../../components/games/ScatteredItems';
import { AnswerGrid } from '../../components/games/AnswerGrid';
import { generateCountAndTap, CountAndTapQuestion, Option } from '../../engines';
import { useGame } from '../../hooks/useGame';
import { useGameContext } from '../../context/GameContext';
import { Colors } from '../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'CountAndTap'>;

export const CountAndTapScreen: React.FC<Props> = ({ navigation, route }) => {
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
    mode: 'countAndTap',
    level,
    generateQuestion: generateCountAndTap,
    onRoundComplete,
  });

  useEffect(() => {
    startGame();
  }, []);

  const q = question as CountAndTapQuestion;

  return (
    <SafeAreaView style={styles.safe}>
      <TopAppBar onSettingsPress={() => navigation.navigate('Settings')} />
      <View style={styles.container}>
        {/* Question Header */}
        <Text style={styles.title}>
          Kaç tane {q.emoji} görüyorsun?
        </Text>

        {/* Progress */}
        <View style={styles.progressRow}>
          <Text style={styles.questionLabel}>
            {questionNumber}/{totalQuestions}
          </Text>
          <Text style={styles.scoreLabel}>Puan: {score}</Text>
        </View>
        <ProgressBar progress={progress} />

        {/* Scattered Items Area */}
        <View style={styles.playArea}>
          <ScoreBubble points={lastPoints} visible={showFeedback && isCorrect} />
          <ScatteredItems emoji={q.emoji} positions={q.itemPositions} />
        </View>

        {/* Feedback Text */}
        {showFeedback && (
          <Text style={[styles.feedback, isCorrect ? styles.feedbackCorrect : styles.feedbackWrong]}>
            {isCorrect ? '🎉 Doğru!' : `❌ Yanlış! Cevap: ${q.correctAnswer}`}
          </Text>
        )}

        {/* Answer Options */}
        <AnswerGrid
          options={q.options}
          onSelect={handleAnswer}
          selectedValue={selectedOption?.value}
          correctAnswer={q.correctAnswer}
          disabled={showFeedback}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.surface },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  title: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 28,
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
  playArea: {
    marginVertical: 16,
    position: 'relative',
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
