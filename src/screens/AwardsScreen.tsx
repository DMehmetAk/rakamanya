import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { TopAppBar } from '../components/common';
import { Colors } from '../theme';
import { useProgress } from '../context/ProgressContext';
import { GameMode } from '../engines/types';
import { MAX_LEVELS } from '../services/progressService';

const GAME_MODES: { mode: GameMode; title: string; emoji: string }[] = [
  { mode: 'countAndTap', title: 'Say ve Dokun', emoji: '🖐️' },
  { mode: 'doubleTrouble', title: 'Çift Bela', emoji: '👯' },
  { mode: 'easyMath', title: 'Kolay Matematik', emoji: '➕' },
  { mode: 'missingNumber', title: 'Kayıp Sayı', emoji: '🕵️' },
  { mode: 'closestNumber', title: 'En Yakın Sayı', emoji: '🎯' },
  { mode: 'numberMatch', title: 'Sayı Eşleştir', emoji: '🧩' },
  { mode: 'challenge', title: 'Yarışma', emoji: '🏆' },
];

export const AwardsScreen: React.FC = () => {
  const { progress, isLoading } = useProgress();

  return (
    <SafeAreaView style={styles.safe}>
      <TopAppBar />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>🏅 Ödüller</Text>
        <Text style={styles.subtitle}>Oyunlardaki başarıların</Text>

        {/* Total stats row */}
        <View style={styles.totalRow}>
          <View style={styles.totalCard}>
            <MaterialIcons name="star" size={28} color={Colors.gameGold} />
            <Text style={styles.totalValue}>{progress.totalStars}</Text>
            <Text style={styles.totalLabel}>Toplam Yıldız</Text>
          </View>
          <View style={styles.totalCard}>
            <Text style={{ fontSize: 28 }}>🏆</Text>
            <Text style={styles.totalValue}>{progress.totalScore.toLocaleString()}</Text>
            <Text style={styles.totalLabel}>Toplam Puan</Text>
          </View>
        </View>

        {GAME_MODES.map((gm) => {
          const modeProgress = progress.modes[gm.mode];
          const completedLevels = Object.values(modeProgress.levels).filter(
            (l) => l.completed
          ).length;
          const totalStars = modeProgress.totalStars;
          const maxStars = MAX_LEVELS * 3;
          const hasPlayed = completedLevels > 0;

          return (
            <View key={gm.mode} style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardEmoji}>{gm.emoji}</Text>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>{gm.title}</Text>
                  {hasPlayed ? (
                    <Text style={styles.cardStat}>
                      En Yüksek: {modeProgress.highScore} puan · Seviye {completedLevels}/{MAX_LEVELS}
                    </Text>
                  ) : (
                    <Text style={styles.cardStat}>Henüz oynanmadı</Text>
                  )}
                </View>
                <View style={styles.starsChip}>
                  <MaterialIcons name="star" size={16} color={Colors.gameGold} />
                  <Text style={styles.starsChipText}>{totalStars}</Text>
                </View>
              </View>

              {/* Star display for each level */}
              {hasPlayed && (
                <>
                  <View style={styles.levelStarsRow}>
                    {Array.from({ length: MAX_LEVELS }, (_, i) => {
                      const lvl = i + 1;
                      const lvlData = modeProgress.levels[lvl];
                      const lvlStars = lvlData?.stars ?? 0;
                      return (
                        <View key={lvl} style={styles.levelStarNode}>
                          <Text style={styles.levelStarNum}>{lvl}</Text>
                          <View style={styles.levelStarIcons}>
                            {[1, 2, 3].map((s) => (
                              <MaterialIcons
                                key={s}
                                name="star"
                                size={10}
                                color={s <= lvlStars ? Colors.gameGold : Colors.outlineVariant}
                              />
                            ))}
                          </View>
                        </View>
                      );
                    })}
                  </View>

                  {/* Overall progress bar */}
                  <View style={styles.progressTrack}>
                    <View
                      style={[
                        styles.progressFill,
                        { width: `${(totalStars / maxStars) * 100}%` },
                      ]}
                    />
                  </View>
                  <Text style={styles.starsRatio}>{totalStars} / {maxStars} yıldız</Text>
                </>
              )}
            </View>
          );
        })}

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.surface },
  container: {
    paddingHorizontal: 20,
    paddingTop: 8,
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
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
    marginBottom: 16,
  },
  totalRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  totalCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    gap: 4,
    borderBottomWidth: 4,
    borderBottomColor: Colors.surfaceContainerHighest,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 3,
  },
  totalValue: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 24,
    fontWeight: '800',
    color: Colors.onSurface,
  },
  totalLabel: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    color: Colors.onSurfaceVariant,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    borderBottomWidth: 4,
    borderBottomColor: Colors.surfaceContainerHighest,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  cardEmoji: {
    fontSize: 36,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 18,
    fontWeight: '800',
    color: Colors.onSurface,
  },
  cardStat: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    marginTop: 2,
  },
  starsChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: Colors.surfaceContainerHigh,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  starsChipText: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 14,
    fontWeight: '800',
    color: Colors.onSurface,
  },
  levelStarsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 4,
  },
  levelStarNode: {
    alignItems: 'center',
    gap: 2,
  },
  levelStarNum: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 11,
    color: Colors.onSurfaceVariant,
  },
  levelStarIcons: {
    flexDirection: 'row',
  },
  progressTrack: {
    height: 8,
    backgroundColor: Colors.surfaceContainerHighest,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.gameGold,
    borderRadius: 4,
  },
  starsRatio: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    textAlign: 'right',
    marginTop: 4,
  },
});
