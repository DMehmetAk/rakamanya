import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { StarRating } from '../components/common';
import { calculateStars } from '../utils/scoring';
import { Colors } from '../theme';
import { useProgress } from '../context/ProgressContext';
import { MAX_LEVELS } from '../services/progressService';

type Props = NativeStackScreenProps<RootStackParamList, 'LevelComplete'>;

export const LevelCompleteScreen: React.FC<Props> = ({ navigation, route }) => {
  const { result } = route.params;
  const { recordLevelComplete, progress } = useProgress();
  const stars = calculateStars(result.correctAnswers, result.totalQuestions);
  const nextLevel = result.level + 1;
  const hasNextLevel = nextLevel <= MAX_LEVELS;

  // Save score to local storage
  React.useEffect(() => {
    recordLevelComplete(result.mode, result.level, result.score, stars);
  }, []);

  const GAME_SCREEN_MAP: Record<string, keyof RootStackParamList> = {
    countAndTap: 'CountAndTap',
    doubleTrouble: 'DoubleTrouble',
    easyMath: 'EasyMath',
    missingNumber: 'MissingNumber',
    closestNumber: 'ClosestNumber',
    numberMatch: 'NumberMatch',
    challenge: 'Challenge',
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Mascot */}
        <Text style={styles.mascot}>🎉</Text>

        {/* Stars */}
        <StarRating stars={stars} size={52} />

        {/* Title */}
        <Text style={styles.title}>BAŞARDIN! 🏆</Text>

        {/* Score Card */}
        <View style={styles.scoreCard}>
          <Text style={styles.scoreLabel}>TOPLAM PUAN</Text>
          <Text style={styles.scoreValue}>{result.score.toLocaleString()}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{result.correctAnswers}</Text>
              <Text style={styles.statLabel}>Doğru</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{result.totalQuestions}</Text>
              <Text style={styles.statLabel}>Toplam</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {result.totalQuestions > 0
                  ? Math.round((result.correctAnswers / result.totalQuestions) * 100)
                  : 0}
                %
              </Text>
              <Text style={styles.statLabel}>Başarı</Text>
            </View>
          </View>

          {/* Progress */}
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${
                    result.totalQuestions > 0
                      ? (result.correctAnswers / result.totalQuestions) * 100
                      : 0
                  }%`,
                },
              ]}
            />
          </View>
          <Text style={styles.levelText}>Seviye {result.level} Tamamlandı!</Text>
        </View>

        {/* Reward Icons */}
        <View style={styles.rewards}>
          <View style={[styles.rewardCircle, { backgroundColor: '#FFF9C4' }]}>
            <Text style={{ fontSize: 24 }}>🪙</Text>
          </View>
          <View style={[styles.rewardCircle, { backgroundColor: 'rgba(0,189,253,0.15)' }]}>
            <Text style={{ fontSize: 24 }}>✨</Text>
          </View>
          <View style={[styles.rewardCircle, { backgroundColor: 'rgba(255,195,190,0.3)' }]}>
            <Text style={{ fontSize: 24 }}>❤️</Text>
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttons}>
          <TouchableOpacity
            style={styles.homeBtn}
            onPress={() => navigation.navigate('LevelMap', { mode: result.mode })}
            activeOpacity={0.8}
          >
            <View style={styles.homeBtnShadow} />
            <View style={styles.homeBtnInner}>
              <Text style={styles.homeBtnIcon}>🗺️</Text>
              <Text style={styles.homeBtnText}>Harita</Text>
            </View>
          </TouchableOpacity>

          {hasNextLevel ? (
            <TouchableOpacity
              style={styles.playAgainBtn}
              onPress={() => {
                const screen = GAME_SCREEN_MAP[result.mode];
                if (screen) {
                  navigation.replace(screen as any, { level: nextLevel });
                }
              }}
              activeOpacity={0.8}
            >
              <View style={styles.playAgainBtnShadow} />
              <View style={styles.playAgainBtnInner}>
                <Text style={styles.playAgainIcon}>▶️</Text>
                <Text style={styles.playAgainText}>Seviye {nextLevel}</Text>
              </View>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.playAgainBtn}
              onPress={() => {
                const screen = GAME_SCREEN_MAP[result.mode];
                if (screen) {
                  navigation.replace(screen as any, { level: result.level });
                }
              }}
              activeOpacity={0.8}
            >
              <View style={styles.playAgainBtnShadow} />
              <View style={styles.playAgainBtnInner}>
                <Text style={styles.playAgainIcon}>🔄</Text>
                <Text style={styles.playAgainText}>Tekrar Oyna</Text>
              </View>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.surface },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  mascot: {
    fontSize: 80,
    marginBottom: 16,
  },
  title: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 42,
    fontWeight: '800',
    color: Colors.primary,
    textAlign: 'center',
    marginVertical: 16,
    transform: [{ rotate: '-2deg' }],
  },
  scoreCard: {
    backgroundColor: Colors.white,
    padding: 28,
    borderRadius: 20,
    elevation: 8,
    shadowColor: Colors.surfaceContainerHighest,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 0,
    borderBottomWidth: 8,
    borderBottomColor: Colors.surfaceContainerHighest,
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
    marginBottom: 20,
    transform: [{ rotate: '1deg' }],
  },
  scoreLabel: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 3,
    marginBottom: 4,
  },
  scoreValue: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 56,
    fontWeight: '800',
    color: Colors.tertiary,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    gap: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 20,
    fontWeight: '800',
    color: Colors.onSurface,
  },
  statLabel: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    color: Colors.onSurfaceVariant,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: Colors.outlineVariant,
  },
  progressTrack: {
    width: '100%',
    height: 24,
    backgroundColor: Colors.surfaceContainerHighest,
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 16,
    borderWidth: 3,
    borderColor: Colors.surfaceContainerHighest,
  },
  progressFill: {
    height: '100%',
    borderRadius: 10,
    backgroundColor: Colors.primaryContainer,
  },
  levelText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    color: Colors.onSurfaceVariant,
    marginTop: 8,
  },
  rewards: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 28,
  },
  rewardCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  buttons: {
    flexDirection: 'row',
    gap: 16,
    width: '100%',
    maxWidth: 400,
  },
  homeBtn: {
    flex: 1,
    position: 'relative',
  },
  homeBtnShadow: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: Colors.primaryDim,
    borderRadius: 28,
    transform: [{ translateY: 4 }],
  },
  homeBtnInner: {
    backgroundColor: Colors.primary,
    paddingVertical: 18,
    borderRadius: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  homeBtnIcon: { fontSize: 20 },
  homeBtnText: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 18,
    fontWeight: '800',
    color: Colors.white,
  },
  playAgainBtn: {
    flex: 1.5,
    position: 'relative',
  },
  playAgainBtnShadow: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: Colors.secondaryDim,
    borderRadius: 28,
    transform: [{ translateY: 4 }],
  },
  playAgainBtnInner: {
    backgroundColor: Colors.secondary,
    paddingVertical: 18,
    borderRadius: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  playAgainIcon: { fontSize: 22 },
  playAgainText: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 20,
    fontWeight: '800',
    color: Colors.white,
  },
});
