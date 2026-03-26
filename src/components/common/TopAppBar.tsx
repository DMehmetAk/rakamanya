import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors } from '../../theme';
import { useProgress } from '../../context/ProgressContext';

interface TopAppBarProps {
  onSettingsPress?: () => void;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({ onSettingsPress }) => {
  const { progress } = useProgress();

  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        <View style={styles.brand}>
          <View style={styles.mascotContainer}>
            <Text style={styles.mascotEmoji}>🔢</Text>
          </View>
          <Text style={styles.title}>Rakamanya</Text>
        </View>
        <View style={styles.rightRow}>
          <View style={styles.starsChip}>
            <MaterialIcons name="star" size={18} color={Colors.gameGold} />
            <Text style={styles.starsText}>{progress.totalStars}</Text>
          </View>
          <TouchableOpacity onPress={onSettingsPress} style={styles.settingsBtn}>
            <MaterialIcons name="settings" size={28} color={Colors.onSurface} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    paddingTop: 8,
    paddingBottom: 8,
    paddingHorizontal: 20,
  },
  inner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  mascotContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.white,
  },
  mascotEmoji: {
    fontSize: 24,
  },
  title: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 26,
    fontWeight: '800',
    fontStyle: 'italic',
    color: Colors.primary,
    letterSpacing: -0.5,
  },
  rightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
  starsText: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 16,
    fontWeight: '800',
    color: Colors.onSurface,
  },
  settingsBtn: {
    padding: 8,
  },
});
