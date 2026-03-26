import React from 'react';
import { View, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface StarRatingProps {
  stars: number; // 0-3
  size?: number;
}

export const StarRating: React.FC<StarRatingProps> = ({ stars, size = 48 }) => {
  return (
    <View style={styles.container}>
      {[1, 2, 3].map((i) => (
        <MaterialIcons
          key={i}
          name={i <= stars ? 'star' : 'star-border'}
          size={i === 2 ? size * 1.2 : size}
          color="#FFD700"
          style={{
            textShadowColor: '#B8860B',
            textShadowOffset: { width: 0, height: 3 },
            textShadowRadius: 0,
          }}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 8,
  },
});
