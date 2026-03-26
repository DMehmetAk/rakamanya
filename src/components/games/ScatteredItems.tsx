import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Colors } from '../../theme';

interface ScatteredItemsProps {
  emoji: string;
  positions: { x: number; y: number }[];
  tappedIndices?: number[];
}

export const ScatteredItems: React.FC<ScatteredItemsProps> = ({
  emoji,
  positions,
  tappedIndices = [],
}) => {
  return (
    <View style={styles.container}>
      {positions.map((pos, index) => {
        const isTapped = tappedIndices.includes(index);
        return (
          <View
            key={index}
            style={[
              styles.item,
              {
                left: `${pos.x}%`,
                top: `${pos.y}%`,
              },
            ]}
          >
            <Text style={styles.emoji}>{emoji}</Text>
            {isTapped && (
              <View style={styles.checkBadge}>
                <Text style={styles.checkMark}>✓</Text>
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 16,
    borderWidth: 3,
    borderStyle: 'dashed',
    borderColor: Colors.outlineVariant,
    position: 'relative',
    overflow: 'hidden',
  },
  item: {
    position: 'absolute',
    width: 72,
    height: 72,
    backgroundColor: Colors.white,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginLeft: -36,
    marginTop: -36,
  },
  emoji: {
    fontSize: 40,
  },
  checkBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.gameGreen,
    borderWidth: 3,
    borderColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '800',
  },
});
