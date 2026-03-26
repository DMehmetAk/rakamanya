import React, { useState, useCallback, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { TopAppBar, ProgressBar } from '../../components/common';
import { MatchCard } from '../../components/games/MatchCard';
import { generateNumberMatch, NumberMatchPair, NumberMatchQuestion } from '../../engines';
import { useGameContext } from '../../context/GameContext';
import { calculateScore } from '../../utils/scoring';
import { Colors } from '../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'NumberMatch'>;

export const NumberMatchScreen: React.FC<Props> = ({ navigation, route }) => {
  const { level } = route.params;
  const { state, dispatch, getResult } = useGameContext();
  const [game, setGame] = useState<NumberMatchQuestion>(() => generateNumberMatch(level));
  const [cards, setCards] = useState<NumberMatchPair[]>(game.pairs);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedCount, setMatchedCount] = useState(0);
  const [moves, setMoves] = useState(0);
  const isProcessing = useRef(false);

  useEffect(() => {
    dispatch({ type: 'START_GAME', mode: 'numberMatch', level });
  }, []);

  const handleCardPress = useCallback(
    (card: NumberMatchPair) => {
      if (isProcessing.current || card.isFlipped || card.isMatched || flippedIds.length >= 2)
        return;

      const newFlipped = [...flippedIds, card.id];
      setFlippedIds(newFlipped);

      setCards((prev) =>
        prev.map((c) => (c.id === card.id ? { ...c, isFlipped: true } : c))
      );

      if (newFlipped.length === 2) {
        isProcessing.current = true;
        setMoves((m) => m + 1);

        const first = cards.find((c) => c.id === newFlipped[0])!;
        const second = card;

        setTimeout(() => {
          if (first.matchValue === second.matchValue) {
            // Match!
            setCards((prev) =>
              prev.map((c) =>
                c.id === first.id || c.id === second.id
                  ? { ...c, isMatched: true, isFlipped: true }
                  : c
              )
            );
            setMatchedCount((prev) => {
              const newCount = prev + 1;
              const points = calculateScore(true, state.streak, level);
              dispatch({ type: 'ANSWER_CORRECT', points });

              if (newCount >= game.totalPairs) {
                dispatch({ type: 'END_GAME' });
                setTimeout(() => {
                  navigation.replace('LevelComplete', { result: getResult() });
                }, 800);
              }
              return newCount;
            });
          } else {
            // No match — flip back
            dispatch({ type: 'ANSWER_WRONG' });
            setCards((prev) =>
              prev.map((c) =>
                c.id === first.id || c.id === second.id
                  ? { ...c, isFlipped: false }
                  : c
              )
            );
          }
          setFlippedIds([]);
          isProcessing.current = false;
        }, 800);
      }
    },
    [flippedIds, cards, state.streak, level, dispatch, game.totalPairs, navigation, getResult]
  );

  const columns = game.totalPairs <= 4 ? 4 : game.totalPairs <= 6 ? 4 : 4;

  return (
    <SafeAreaView style={styles.safe}>
      <TopAppBar onSettingsPress={() => navigation.navigate('Settings')} />
      <View style={styles.container}>
        <Text style={styles.title}>🧩 Eşleştir!</Text>
        <Text style={styles.subtitle}>İşlemleri sonuçlarıyla eşleştir</Text>

        <View style={styles.statsRow}>
          <Text style={styles.stat}>Hamle: {moves}</Text>
          <Text style={styles.stat}>
            Eşleşme: {matchedCount}/{game.totalPairs}
          </Text>
          <Text style={styles.stat}>Puan: {state.score}</Text>
        </View>

        <ProgressBar progress={matchedCount / game.totalPairs} color={Colors.gameGreen} />

        <View style={styles.grid}>
          {cards.map((card) => (
            <View key={card.id} style={styles.cardCell}>
              <MatchCard
                card={card}
                onPress={() => handleCardPress(card)}
                disabled={isProcessing.current}
              />
            </View>
          ))}
        </View>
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
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  stat: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    color: Colors.onSurfaceVariant,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'center',
    marginTop: 24,
  },
  cardCell: {
    width: '22%',
  },
});
