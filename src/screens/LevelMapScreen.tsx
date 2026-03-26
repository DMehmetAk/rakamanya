import React, { useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { Colors } from '../theme';
import { useProgress } from '../context/ProgressContext';
import { GameMode } from '../engines/types';
import { MAX_LEVELS } from '../services/progressService';

type Props = NativeStackScreenProps<RootStackParamList, 'LevelMap'>;

const GAME_SCREEN_MAP: Record<GameMode, keyof RootStackParamList> = {
  countAndTap: 'CountAndTap',
  doubleTrouble: 'DoubleTrouble',
  easyMath: 'EasyMath',
  missingNumber: 'MissingNumber',
  closestNumber: 'ClosestNumber',
  numberMatch: 'NumberMatch',
  challenge: 'Challenge',
};

const GAME_INFO: Record<GameMode, { title: string; emoji: string; color: string; shadowColor: string }> = {
  countAndTap: { title: 'Say ve Dokun', emoji: '🖐️', color: '#E291FF', shadowColor: '#600082' },
  doubleTrouble: { title: 'Çift Bela', emoji: '👯', color: '#FFC3BE', shadowColor: '#940014' },
  easyMath: { title: 'Kolay Matematik', emoji: '➕', color: '#FFE66D', shadowColor: '#B18500' },
  missingNumber: { title: 'Kayıp Sayı', emoji: '🕵️', color: '#00BDFD', shadowColor: '#005F81' },
  closestNumber: { title: 'En Yakın Sayı', emoji: '🎯', color: '#00BDFD', shadowColor: '#005F81' },
  numberMatch: { title: 'Sayı Eşleştir', emoji: '🧩', color: '#FFC3BE', shadowColor: '#940014' },
  challenge: { title: 'Yarışma', emoji: '🏆', color: '#2D003F', shadowColor: '#1A0026' },
};

// Positions for the winding snake path (alternating left/center/right)
const NODE_POSITIONS: Array<'left' | 'center' | 'right'> = [
  'center', 'right', 'left', 'right', 'center',
  'left', 'right', 'center', 'left', 'center',
];

const SCREEN_WIDTH = Dimensions.get('window').width;
const NODE_SIZE = 80;
const BIG_NODE_SIZE = 90;
const MILESTONE_LEVELS = [5, 10]; // special milestone levels

const StarRow: React.FC<{ stars: number; size?: number }> = ({ stars, size = 20 }) => (
  <View style={{ flexDirection: 'row', gap: 2 }}>
    {[1, 2, 3].map((i) => (
      <MaterialIcons
        key={i}
        name="star"
        size={size}
        color={i <= stars ? Colors.gameGold : Colors.outlineVariant}
      />
    ))}
  </View>
);

export const LevelMapScreen: React.FC<Props> = ({ navigation, route }) => {
  const { mode } = route.params;
  const { progress } = useProgress();
  const modeProgress = progress.modes[mode];
  const gameInfo = GAME_INFO[mode];

  const levels = useMemo(
    () =>
      Array.from({ length: MAX_LEVELS }, (_, i) => {
        const lvl = i + 1;
        const levelData = modeProgress.levels[lvl];
        const isUnlocked = lvl <= modeProgress.unlockedLevel;
        const isCompleted = levelData?.completed ?? false;
        const stars = levelData?.stars ?? 0;
        const score = levelData?.score ?? 0;
        const isMilestone = MILESTONE_LEVELS.includes(lvl);
        return { lvl, isUnlocked, isCompleted, stars, score, isMilestone };
      }),
    [modeProgress]
  );

  const handleLevelPress = (lvl: number, isUnlocked: boolean) => {
    if (!isUnlocked) return;
    const screen = GAME_SCREEN_MAP[mode];
    navigation.navigate(screen as any, { level: lvl });
  };

  const getNodeStyle = (pos: 'left' | 'center' | 'right') => {
    const containerWidth = Math.min(SCREEN_WIDTH - 40, 380);
    const margin = 24;
    if (pos === 'left') return { alignSelf: 'flex-start' as const, marginLeft: margin };
    if (pos === 'right') return { alignSelf: 'flex-end' as const, marginRight: margin };
    return { alignSelf: 'center' as const };
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={28} color={Colors.onSurface} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerEmoji}>{gameInfo.emoji}</Text>
          <Text style={styles.headerTitle}>{gameInfo.title}</Text>
        </View>
        <View style={styles.starsChip}>
          <MaterialIcons name="star" size={18} color={Colors.gameGold} />
          <Text style={styles.starsChipText}>{modeProgress.totalStars}</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Path decoration caption */}
        <View style={styles.pathCaption}>
          <Text style={styles.pathCaptionText}>
            {modeProgress.unlockedLevel <= MAX_LEVELS
              ? `Seviye ${modeProgress.unlockedLevel}'e kadar açık 🗺️`
              : 'Tüm seviyeler tamamlandı! 🎉'}
          </Text>
        </View>

        {/* Winding Level Nodes */}
        <View style={styles.mapContainer}>
          {levels.map(({ lvl, isUnlocked, isCompleted, stars, score, isMilestone }, idx) => {
            const pos = NODE_POSITIONS[idx] ?? 'center';
            const nodeSize = isMilestone ? BIG_NODE_SIZE : NODE_SIZE;

            return (
              <View key={lvl} style={[styles.nodeWrapper, getNodeStyle(pos)]}>
                <TouchableOpacity
                  onPress={() => handleLevelPress(lvl, isUnlocked)}
                  activeOpacity={isUnlocked ? 0.75 : 1}
                  style={[
                    styles.nodeOuter,
                    {
                      width: nodeSize,
                      height: nodeSize,
                      borderRadius: nodeSize / 2,
                    },
                    isUnlocked && isCompleted && styles.nodeCompleted,
                    isUnlocked && !isCompleted && styles.nodeUnlocked,
                    !isUnlocked && styles.nodeLocked,
                    isMilestone && isUnlocked && styles.nodeMilestone,
                  ]}
                >
                  {!isUnlocked ? (
                    <MaterialIcons name="lock" size={32} color={Colors.outline} />
                  ) : isMilestone && !isCompleted ? (
                    <MaterialIcons name="emoji-events" size={38} color={Colors.white} />
                  ) : isCompleted ? (
                    <Text style={styles.nodeLevel}>{lvl}</Text>
                  ) : (
                    <Text style={[styles.nodeLevel, { color: Colors.white }]}>{lvl}</Text>
                  )}
                </TouchableOpacity>

                {/* Shadow under unlocked node */}
                {isUnlocked && (
                  <View
                    style={[
                      styles.nodeShadow,
                      {
                        width: nodeSize,
                        borderRadius: nodeSize / 2,
                        backgroundColor: isCompleted
                          ? Colors.primaryDim
                          : Colors.outline,
                      },
                    ]}
                  />
                )}

                {/* Stars above completed node */}
                {isCompleted && (
                  <View style={styles.starsAbove}>
                    <StarRow stars={stars} size={16} />
                  </View>
                )}

                {/* Score below */}
                {isCompleted && score > 0 && (
                  <Text style={styles.nodeScore}>{score} puan</Text>
                )}

                {/* Level number below locked */}
                {!isUnlocked && (
                  <Text style={styles.lockedLabel}>{lvl}</Text>
                )}

                {/* "OYNA" badge on the current unlocked level */}
                {isUnlocked && !isCompleted && lvl === modeProgress.unlockedLevel && (
                  <View style={styles.playBadge}>
                    <Text style={styles.playBadgeText}>OYNA!</Text>
                  </View>
                )}
              </View>
            );
          })}

          {/* Decorative floating elements */}
          <View style={styles.decoCloud}>
            <Text style={{ fontSize: 28 }}>☁️</Text>
          </View>
          <View style={styles.decoRocket}>
            <Text style={{ fontSize: 32 }}>🚀</Text>
          </View>
          <View style={styles.decoPaw}>
            <Text style={{ fontSize: 28 }}>🐾</Text>
          </View>
        </View>

        {/* Bottom padding */}
        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Floating "Next Level" shortcut */}
      {modeProgress.unlockedLevel <= MAX_LEVELS && (
        <View style={styles.nextLevelFloat}>
          <TouchableOpacity
            style={styles.nextLevelBtn}
            activeOpacity={0.85}
            onPress={() =>
              handleLevelPress(modeProgress.unlockedLevel, true)
            }
          >
            <View style={styles.nextLevelBtnShadow} />
            <View style={styles.nextLevelBtnInner}>
              <Text style={styles.nextLevelLabel}>Sonraki</Text>
              <Text style={styles.nextLevelNum}>LVL {modeProgress.unlockedLevel}</Text>
            </View>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.outlineVariant,
    backgroundColor: Colors.surface,
    gap: 8,
  },
  backBtn: {
    padding: 6,
  },
  headerCenter: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginLeft: 4,
  },
  headerEmoji: {
    fontSize: 28,
  },
  headerTitle: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 20,
    fontWeight: '800',
    color: Colors.onSurface,
  },
  starsChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.surfaceContainerHigh,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  starsChipText: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 16,
    fontWeight: '800',
    color: Colors.onSurface,
  },
  scrollContent: {
    paddingTop: 16,
    paddingHorizontal: 20,
  },
  pathCaption: {
    alignItems: 'center',
    marginBottom: 20,
  },
  pathCaptionText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 15,
    color: Colors.onSurfaceVariant,
  },
  mapContainer: {
    position: 'relative',
    gap: 32,
  },
  nodeWrapper: {
    alignItems: 'center',
    gap: 4,
  },
  nodeOuter: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  nodeCompleted: {
    backgroundColor: Colors.primaryContainer,
    borderBottomWidth: 6,
    borderBottomColor: Colors.primaryDim,
  },
  nodeUnlocked: {
    backgroundColor: Colors.primary,
    borderBottomWidth: 6,
    borderBottomColor: Colors.primaryDim,
  },
  nodeLocked: {
    backgroundColor: Colors.surfaceContainerHighest,
    borderBottomWidth: 4,
    borderBottomColor: Colors.outlineVariant,
    opacity: 0.8,
  },
  nodeMilestone: {
    backgroundColor: Colors.tertiary,
    borderBottomWidth: 6,
    borderBottomColor: Colors.tertiaryDim,
  },
  nodeShadow: {
    position: 'absolute',
    bottom: -8,
    height: 12,
    opacity: 0.4,
    zIndex: 0,
  },
  nodeLevel: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 30,
    fontWeight: '800',
    color: Colors.white,
  },
  starsAbove: {
    position: 'absolute',
    top: -22,
  },
  nodeScore: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 11,
    color: Colors.onSurfaceVariant,
    marginTop: 6,
  },
  lockedLabel: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 16,
    fontWeight: '800',
    color: Colors.outline,
    opacity: 0.6,
    marginTop: 4,
  },
  playBadge: {
    position: 'absolute',
    top: -20,
    backgroundColor: Colors.secondary,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderBottomWidth: 3,
    borderBottomColor: Colors.secondaryDim,
  },
  playBadgeText: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 12,
    fontWeight: '800',
    color: Colors.white,
  },

  // Decorative elements
  decoCloud: {
    position: 'absolute',
    top: '12%',
    left: '5%',
    opacity: 0.7,
  },
  decoRocket: {
    position: 'absolute',
    top: '45%',
    right: '2%',
    transform: [{ rotate: '12deg' }],
    opacity: 0.8,
  },
  decoPaw: {
    position: 'absolute',
    top: '75%',
    left: '2%',
    transform: [{ rotate: '-6deg' }],
    opacity: 0.7,
  },

  // Next level floating button
  nextLevelFloat: {
    position: 'absolute',
    bottom: 32,
    right: 20,
  },
  nextLevelBtn: {
    position: 'relative',
  },
  nextLevelBtnShadow: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 4,
    bottom: -4,
    backgroundColor: Colors.primaryDim,
    borderRadius: 20,
  },
  nextLevelBtnInner: {
    backgroundColor: Colors.primaryContainer,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: 'center',
    borderBottomWidth: 4,
    borderBottomColor: Colors.primaryDim,
  },
  nextLevelLabel: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 11,
    fontWeight: '700',
    color: Colors.onPrimaryContainer,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  nextLevelNum: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 20,
    fontWeight: '800',
    color: Colors.onPrimaryContainer,
  },
});
