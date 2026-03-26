import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../../theme';

interface AnswerButtonProps {
  value: number | string;
  bgColor: string;
  shadowColor: string;
  onPress: () => void;
  disabled?: boolean;
  selected?: boolean;
  isCorrect?: boolean;
  style?: ViewStyle;
}

export const AnswerButton: React.FC<AnswerButtonProps> = ({
  value,
  bgColor,
  shadowColor,
  onPress,
  disabled = false,
  selected = false,
  isCorrect,
  style,
}) => {
  const getBorderColor = () => {
    if (selected && isCorrect === true) return Colors.gameGreen;
    if (selected && isCorrect === false) return Colors.error;
    return 'transparent';
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.button,
        {
          backgroundColor: bgColor,
          shadowColor: shadowColor,
          elevation: selected ? 0 : 6,
          transform: [{ translateY: selected ? 4 : 0 }],
          borderColor: getBorderColor(),
          borderWidth: selected ? 4 : 0,
        },
        style,
      ]}
    >
      <Text style={styles.text}>{value}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    minHeight: 90,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 12,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  text: {
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 40,
    fontWeight: '800',
    color: Colors.white,
    textShadowColor: 'rgba(0,0,0,0.15)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 0,
  },
});
