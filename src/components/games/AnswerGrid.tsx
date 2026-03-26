import React from 'react';
import { View, StyleSheet } from 'react-native';
import { AnswerButton } from '../common/AnswerButton';
import { Option } from '../../engines/types';
import { ANSWER_BUTTON_COLORS } from '../../theme';

interface AnswerGridProps {
  options: Option[];
  onSelect: (option: Option) => void;
  selectedValue?: number | null;
  correctAnswer?: number;
  disabled?: boolean;
}

export const AnswerGrid: React.FC<AnswerGridProps> = ({
  options,
  onSelect,
  selectedValue,
  correctAnswer,
  disabled = false,
}) => {
  return (
    <View style={styles.grid}>
      {options.map((option, index) => {
        const colorSet = ANSWER_BUTTON_COLORS[index % ANSWER_BUTTON_COLORS.length];
        const isSelected = selectedValue === option.value;
        const showResult = selectedValue != null;

        return (
          <View key={`${option.value}-${index}`} style={styles.cell}>
            <AnswerButton
              value={option.value}
              bgColor={colorSet.bg}
              shadowColor={colorSet.shadow}
              onPress={() => onSelect(option)}
              disabled={disabled}
              selected={isSelected}
              isCorrect={showResult && isSelected ? option.isCorrect : undefined}
            />
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    justifyContent: 'center',
    width: '100%',
  },
  cell: {
    width: '45%',
  },
});
