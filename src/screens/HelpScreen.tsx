import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { TopAppBar } from '../components/common';
import { Colors } from '../theme';

const HELP_ITEMS = [
  {
    emoji: '🖐️',
    title: 'Say ve Dokun',
    desc: 'Ekranda gördüğün nesneleri say ve doğru sayıyı seç!',
  },
  {
    emoji: '👯',
    title: 'Çift Bela',
    desc: 'Verilen çarpma işleminin sonucunu 4 seçenek arasından bul!',
  },
  {
    emoji: '➕',
    title: 'Kolay Matematik',
    desc: 'Toplama ve çıkarma işlemlerini çöz. Seviye yükseldikçe sayılar büyür!',
  },
  {
    emoji: '🕵️',
    title: 'Kayıp Sayı',
    desc: 'Sayı trenindeki eksik sayıyı bul! Dizideki sıralamayı takip et.',
  },
  {
    emoji: '🎯',
    title: 'En Yakın Sayı',
    desc: 'Hedef sayıya en yakın olan sayıyı seç!',
  },
  {
    emoji: '🧩',
    title: 'Sayı Eşleştir',
    desc: 'İşlemleri sonuçlarıyla eşleştir! Kartları çevirerek doğru çiftleri bul.',
  },
  {
    emoji: '🏆',
    title: 'Yarışma Modu',
    desc: 'Her türden karışık sorular! Tüm modlardan sorularla kendini test et.',
  },
  {
    emoji: '⭐',
    title: 'Puanlama',
    desc: 'Her doğru cevap puan kazandırır. Art arda doğru cevaplarla bonus kazan! 3 yıldız almak için %100 doğruluk gerekir.',
  },
];

export const HelpScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.safe}>
      <TopAppBar />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>❓ Nasıl Oynanır?</Text>
        <Text style={styles.subtitle}>Her oyun modunda farklı bir macera seni bekliyor!</Text>

        {HELP_ITEMS.map((item, i) => (
          <View key={i} style={styles.card}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <View style={styles.textArea}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDesc}>{item.desc}</Text>
            </View>
          </View>
        ))}

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.surface },
  container: {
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
    fontSize: 15,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
    marginBottom: 24,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    gap: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    borderBottomWidth: 3,
    borderBottomColor: Colors.surfaceContainerHighest,
  },
  emoji: {
    fontSize: 36,
  },
  textArea: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 17,
    fontWeight: '800',
    color: Colors.onSurface,
    marginBottom: 4,
  },
  cardDesc: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 13,
    color: Colors.onSurfaceVariant,
    lineHeight: 18,
  },
});
