import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Frequency } from '../types';
import { COLORS, SPACING } from '../constants';

interface FrequencyCardProps {
  frequency: Frequency;
  isSelected: boolean;
  onPress: () => void;
}

export const FrequencyCard: React.FC<FrequencyCardProps> = ({
  frequency,
  isSelected,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.card,
        isSelected && styles.cardSelected,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <Text style={styles.name}>{frequency.name}</Text>
        <Text style={styles.hz}>{frequency.hz} Hz</Text>
      </View>
      <View style={styles.waveIcon}>
        <Text style={styles.waveText}>〰️</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.md,
    marginVertical: SPACING.xs,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  cardSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.surfaceLight,
  },
  content: {
    flex: 1,
  },
  name: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
  hz: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginTop: SPACING.xs,
  },
  waveIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  waveText: {
    fontSize: 20,
  },
});
