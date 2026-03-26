import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../theme';

interface QuestionCardProps {
  children: React.ReactNode;
  subtitle?: string;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ children, subtitle }) => {
  return (
    <View style={styles.card}>
      {children}
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.surfaceContainerHighest,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 8,
    borderBottomWidth: 8,
    borderBottomColor: Colors.surfaceContainerHighest,
  },
  subtitle: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    fontWeight: '700',
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginTop: 16,
  },
});
