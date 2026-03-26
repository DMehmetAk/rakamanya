import React, { useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { TopAppBar, ProgressBar, ScoreBubble } from '../../components/common';
import { NumberTrain } from '../../components/games/NumberTrain';
import { AnswerGrid } from '../../components/games/AnswerGrid';
import { generateMissingNumber, MissingNumberQuestion } from '../../engines';
import { useGame } from '../../hooks/useGame';
import { useGameContext } from '../../context/GameContext';
import { Colors } from '../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'MissingNumber'>;

export const MissingNumberScreen: React.FC<Props> = ({ navigation, route }) => {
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
    mode: 'missingNumber',
    level,
    generateQuestion: generateMissingNumber,
    onRoundComplete,
  });

  useEffect(() => {
    startGame();
  }, []);

  const q = question as MissingNumberQuestion;

  return (
    <SafeAreaView style={styles.safe}>
      <TopAppBar onSettingsPress={() => navigation.navigate('Settings')} />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <Text style={styles.title}>🔍 Sıradaki ne?</Text>
        <Text style={styles.subtitle}>Trenin devam etmesi için sayıyı bul!</Text>

        {/* Progress */}
        <View style={styles.progressRow}>
          <Text style={styles.questionLabel}>{questionNumber}/{totalQuestions}</Text>
          <Text style={styles.scoreLabel}>Puan: {score}</Text>
        </View>
        <ProgressBar progress={progress} />

        {/* Number Train */}
        <View style={styles.trainArea}>
          <ScoreBubble points={lastPoints} visible={showFeedback && isCorrect} />
          <NumberTrain sequence={q.sequence} />
        </View>

        {/* Feedback */}
        {showFeedback && (
          <Text style={[styles.feedback, isCorrect ? styles.feedbackCorrect : styles.feedbackWrong]}>
            {isCorrect ? '🚂 Tren gidiyor!' : `❌ Cevap: ${q.correctAnswer}`}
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

        {/* Level Progress */}
        <View style={styles.levelBox}>
          <Text style={styles.levelProgress}>Seviye {level} İlerleme</Text>
          <Text style={styles.levelPercent}>{Math.round(progress * 100)}%</Text>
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
    color: Colors.onSurface,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: Colors.primary,
    textAlign: 'center',
    marginBottom: 16,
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
  trainArea: {
    marginVertical: 24,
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
  answerArea: {
    marginTop: 8,
  },
  levelBox: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 24,
    padding: 20,
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  levelProgress: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: Colors.onSurfaceVariant,
  },
  levelPercent: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 18,
    color: Colors.primary,
  },
});
