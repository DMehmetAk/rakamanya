import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Colors } from '../../theme';
import { NumberMatchPair } from '../../engines/types';

interface MatchCardProps {
  card: NumberMatchPair;
  onPress: () => void;
  disabled?: boolean;
}

export const MatchCard: React.FC<MatchCardProps> = ({ card, onPress, disabled }) => {
  const isRevealed = card.isFlipped || card.isMatched;

  return (
    <TouchableOpacity
      style={[
        styles.card,
        isRevealed ? styles.cardRevealed : styles.cardHidden,
        card.isMatched && styles.cardMatched,
      ]}
      onPress={onPress}
      disabled={disabled || card.isMatched}
      activeOpacity={0.8}
    >
      {isRevealed ? (
        <Text style={[styles.text, card.isMatched && styles.textMatched]}>
          {card.display}
        </Text>
      ) : (
        <Text style={styles.questionMark}>?</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    aspectRatio: 1,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  cardHidden: {
    backgroundColor: Colors.primaryContainer,
    borderBottomWidth: 6,
    borderBottomColor: Colors.primaryDim,
  },
  cardRevealed: {
    backgroundColor: Colors.white,
    borderWidth: 3,
    borderColor: Colors.surfaceContainerHighest,
  },
  cardMatched: {
    backgroundColor: '#E8F5E9',
    borderColor: Colors.gameGreen,
    opacity: 0.8,
  },
  text: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 22,
    fontWeight: '800',
    color: Colors.onSurface,
  },
  textMatched: {
    color: Colors.gameGreen,
  },
  questionMark: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 28,
    fontWeight: '800',
    color: Colors.white,
  },
});
