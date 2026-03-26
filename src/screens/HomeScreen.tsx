import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';
import { TopAppBar } from '../components/common';
import { Colors, Spacing } from '../theme';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface GameModeItem {
  key: keyof RootStackParamList;
  emoji: string;
  title: string;
  subtitle: string;
  bgColor: string;
  shadowColor: string;
}

const SCREEN_TO_MODE: Record<string, string> = {
  ClosestNumber: 'closestNumber',
  DoubleTrouble: 'doubleTrouble',
  CountAndTap: 'countAndTap',
  EasyMath: 'easyMath',
  MissingNumber: 'missingNumber',
  NumberMatch: 'numberMatch',
  Challenge: 'challenge',
};

const GAME_MODES: GameModeItem[] = [
  {
    key: 'ClosestNumber',
    emoji: '🎯',
    title: 'En Yakın Sayı',
    subtitle: 'En yakın olanı bulabilir misin?',
    bgColor: '#00BDFD',
    shadowColor: '#005F81',
  },
  {
    key: 'DoubleTrouble',
    emoji: '👯',
    title: 'Çift Bela',
    subtitle: 'Çarpma zamanı!',
    bgColor: '#FFC3BE',
    shadowColor: '#940014',
  },
  {
    key: 'CountAndTap',
    emoji: '🖐️',
    title: 'Say ve Dokun',
    subtitle: 'Ekrandaki nesneleri say!',
    bgColor: '#E291FF',
    shadowColor: '#600082',
  },
  {
    key: 'EasyMath',
    emoji: '➕',
    title: 'Kolay Matematik',
    subtitle: 'Toplama ve çıkarma!',
    bgColor: '#FFE66D',
    shadowColor: '#B18500',
  },
  {
    key: 'MissingNumber',
    emoji: '🕵️',
    title: 'Kayıp Sayı',
    subtitle: 'Gizli sayıyı bul!',
    bgColor: '#00BDFD',
    shadowColor: '#005F81',
  },
  {
    key: 'NumberMatch',
    emoji: '🧩',
    title: 'Sayı Eşleştir',
    subtitle: 'Doğru çiftleri bul!',
    bgColor: '#FFC3BE',
    shadowColor: '#940014',
  },
];

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();

  const navigateToGame = (key: keyof RootStackParamList) => {
    // Navigate to level map for the corresponding game mode
    const modeKey = SCREEN_TO_MODE[key as string];
    if (modeKey) {
      navigation.navigate('LevelMap', { mode: modeKey as any });
    } else {
      navigation.navigate(key as any, { level: 1 });
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <TopAppBar onSettingsPress={() => navigation.navigate('Settings')} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Oynamaya Hazır mısın?</Text>
          <Text style={styles.heroSubtitle}>Bir oyun modu seç ve yıldız kazan! ⭐</Text>
        </View>

        {/* Game Mode Grid */}
        <View style={styles.grid}>
          {GAME_MODES.map((mode) => (
            <TouchableOpacity
              key={mode.key}
              style={[
                styles.card,
                {
                  backgroundColor: mode.bgColor,
                  shadowColor: mode.shadowColor,
                },
              ]}
              activeOpacity={0.85}
              onPress={() => navigateToGame(mode.key)}
            >
              <Text style={styles.cardEmoji}>{mode.emoji}</Text>
              <Text style={styles.cardTitle}>{mode.title}</Text>
              <Text style={styles.cardSubtitle}>{mode.subtitle}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Challenge Mode */}
        <TouchableOpacity
          style={styles.challengeCard}
          activeOpacity={0.85}
          onPress={() => navigateToGame('Challenge')}
        >
          <View style={styles.challengeLeft}>
            <Text style={styles.challengeTitle}>Yarışma Modu</Text>
            <Text style={styles.challengeSubtitle}>Büyük teste hazır mısın?</Text>
          </View>
          <Text style={styles.challengeEmoji}>🏆</Text>
        </TouchableOpacity>

        {/* Mascots */}
        <View style={styles.mascots}>
          <View style={styles.mascotCircle}>
            <Text style={{ fontSize: 28 }}>🐶</Text>
          </View>
          <View style={[styles.mascotCircle, styles.mascotBig]}>
            <Text style={{ fontSize: 36 }}>😺</Text>
          </View>
          <View style={styles.mascotCircle}>
            <Text style={{ fontSize: 28 }}>🐸</Text>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  hero: {
    alignItems: 'center',
    marginBottom: 28,
  },
  heroTitle: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 32,
    fontWeight: '800',
    color: Colors.onSurface,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    fontWeight: '700',
    color: Colors.onSurfaceVariant,
    marginTop: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    justifyContent: 'space-between',
  },
  card: {
    width: '47%',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 6,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 0,
    marginBottom: 4,
  },
  cardEmoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  cardTitle: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 17,
    fontWeight: '800',
    color: Colors.onSurface,
    textAlign: 'center',
  },
  cardSubtitle: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(0,0,0,0.6)',
    textAlign: 'center',
    marginTop: 2,
  },
  challengeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2D003F',
    borderRadius: 16,
    padding: 24,
    marginTop: 20,
    elevation: 6,
    shadowColor: '#1A0026',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  challengeLeft: {
    flex: 1,
  },
  challengeTitle: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 24,
    fontWeight: '800',
    color: Colors.white,
  },
  challengeSubtitle: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  challengeEmoji: {
    fontSize: 56,
  },
  mascots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    gap: 12,
    marginTop: 32,
    opacity: 0.9,
  },
  mascotCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.surfaceContainerHighest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mascotBig: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: Colors.primaryContainer,
    borderWidth: 3,
    borderColor: Colors.onPrimaryContainer,
  },
});
