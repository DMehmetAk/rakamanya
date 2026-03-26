import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '../../theme';

const CARRIAGE_COLORS = [
  Colors.secondaryContainer,
  Colors.tertiaryContainer,
  Colors.primaryFixedDim,
  Colors.primaryContainer,
  Colors.surfaceContainerHighest,
];

interface NumberTrainProps {
  sequence: (number | null)[];
}

export const NumberTrain: React.FC<NumberTrainProps> = ({ sequence }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      {/* Engine */}
      <View style={styles.carriageWrapper}>
        <View style={[styles.engine, { backgroundColor: Colors.primaryContainer }]}>
          <View style={styles.chimney} />
          <View style={styles.faceRow}>
            <View style={styles.eye}>
              <View style={styles.pupil} />
            </View>
            <View style={styles.eye}>
              <View style={styles.pupil} />
            </View>
          </View>
        </View>
        <View style={styles.wheelsRow}>
          <View style={styles.wheel} />
          <View style={styles.wheel} />
        </View>
      </View>

      {/* Carriages */}
      {sequence.map((num, index) => {
        const isMissing = num === null;
        const color = CARRIAGE_COLORS[index % CARRIAGE_COLORS.length];

        return (
          <View key={index} style={styles.carriageWrapper}>
            {/* Connector */}
            <View style={styles.connector} />
            <View
              style={[
                styles.carriage,
                {
                  backgroundColor: isMissing ? Colors.surfaceContainerHighest : color,
                  borderWidth: isMissing ? 3 : 0,
                  borderStyle: isMissing ? 'dashed' : 'solid',
                  borderColor: isMissing ? Colors.outlineVariant : 'transparent',
                },
              ]}
            >
              {isMissing ? (
                <Text style={styles.questionMark}>?</Text>
              ) : (
                <Text style={styles.number}>{num}</Text>
              )}
            </View>
            <View style={styles.wheelsRow}>
              <View style={styles.wheel} />
              <View style={styles.wheel} />
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    alignItems: 'flex-end',
    paddingHorizontal: 24,
    paddingBottom: 16,
    gap: 4,
  },
  carriageWrapper: {
    alignItems: 'center',
    position: 'relative',
  },
  engine: {
    width: 80,
    height: 80,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 6,
    borderBottomColor: Colors.primaryDim,
  },
  chimney: {
    position: 'absolute',
    top: -16,
    width: 24,
    height: 24,
    backgroundColor: Colors.secondary,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomWidth: 3,
    borderBottomColor: Colors.secondaryDim,
  },
  faceRow: {
    flexDirection: 'row',
    gap: 8,
  },
  eye: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pupil: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: Colors.onBackground,
  },
  carriage: {
    width: 80,
    height: 64,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 6,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  connector: {
    position: 'absolute',
    left: -12,
    top: 28,
    width: 16,
    height: 8,
    backgroundColor: Colors.outlineVariant,
    borderRadius: 4,
    zIndex: -1,
  },
  number: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 28,
    fontWeight: '800',
    color: Colors.onBackground,
  },
  questionMark: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 28,
    fontWeight: '800',
    color: Colors.outlineVariant,
  },
  wheelsRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: -6,
  },
  wheel: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.onBackground,
    borderWidth: 3,
    borderColor: Colors.surfaceContainerHighest,
  },
});
