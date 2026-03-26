import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../theme';

interface QuestionBubbleProps {
  children: React.ReactNode;
}

export const QuestionBubble: React.FC<QuestionBubbleProps> = ({ children }) => {
  return (
    <View style={styles.container}>
      <View style={styles.bubble}>{children}</View>
      <View style={styles.arrow} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '100%',
    maxWidth: 300,
  },
  bubble: {
    backgroundColor: Colors.white,
    padding: 24,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: Colors.surfaceContainerHigh,
    shadowColor: Colors.surfaceContainerHighest,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 6,
    width: '100%',
    alignItems: 'center',
  },
  arrow: {
    width: 24,
    height: 24,
    backgroundColor: Colors.white,
    borderRightWidth: 3,
    borderBottomWidth: 3,
    borderColor: Colors.surfaceContainerHigh,
    transform: [{ rotate: '45deg' }],
    marginTop: -14,
  },
});
