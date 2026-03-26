import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors } from '../theme';

export const SettingsScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={28} color={Colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ayarlar</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.container}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Uygulama</Text>

          <View style={styles.row}>
            <MaterialIcons name="volume-up" size={24} color={Colors.primary} />
            <Text style={styles.rowLabel}>Ses Efektleri</Text>
            <Text style={styles.rowValue}>Açık</Text>
          </View>

          <View style={styles.row}>
            <MaterialIcons name="music-note" size={24} color={Colors.primary} />
            <Text style={styles.rowLabel}>Müzik</Text>
            <Text style={styles.rowValue}>Açık</Text>
          </View>

          <View style={styles.row}>
            <MaterialIcons name="vibration" size={24} color={Colors.primary} />
            <Text style={styles.rowLabel}>Titreşim</Text>
            <Text style={styles.rowValue}>Açık</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hakkında</Text>
          <View style={styles.row}>
            <MaterialIcons name="info" size={24} color={Colors.primary} />
            <Text style={styles.rowLabel}>Versiyon</Text>
            <Text style={styles.rowValue}>1.0.0</Text>
          </View>
        </View>

        <View style={styles.brandingArea}>
          <Text style={styles.brandEmoji}>🔢</Text>
          <Text style={styles.brandName}>Rakamanya</Text>
          <Text style={styles.brandTagline}>Sayılarla eğlenceli öğrenme</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.surface },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: {
    padding: 8,
  },
  headerTitle: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 20,
    fontWeight: '800',
    color: Colors.onSurface,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    fontWeight: '700',
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    gap: 14,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
  },
  rowLabel: {
    flex: 1,
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: Colors.onSurface,
  },
  rowValue: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    color: Colors.primary,
  },
  brandingArea: {
    alignItems: 'center',
    marginTop: 48,
    opacity: 0.6,
  },
  brandEmoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  brandName: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 22,
    fontWeight: '800',
    fontStyle: 'italic',
    color: Colors.primary,
  },
  brandTagline: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 13,
    color: Colors.onSurfaceVariant,
    marginTop: 4,
  },
});
