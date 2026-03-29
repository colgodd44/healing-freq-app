import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Preset } from '../types';
import { COLORS, SPACING, FREQUENCIES } from '../constants';

interface PresetCardProps {
  preset: Preset;
  onPress: () => void;
}

export const PresetCard: React.FC<PresetCardProps> = ({ preset, onPress }) => {
  const freqNames = preset.frequencies
    .map(id => FREQUENCIES.find(f => f.id === id)?.name || '')
    .slice(0, 3);

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <LinearGradient
        colors={preset.gradient as [string, string]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <Text style={styles.icon}>{preset.icon}</Text>
        <Text style={styles.name}>{preset.name}</Text>
        <Text style={styles.description}>{preset.description}</Text>
        <View style={styles.frequencies}>
          {freqNames.map((name, index) => (
            <View key={index} style={styles.freqTag}>
              <Text style={styles.freqText}>{name}</Text>
            </View>
          ))}
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: SPACING.lg,
    marginVertical: SPACING.sm,
    minHeight: 160,
  },
  icon: {
    fontSize: 32,
    marginBottom: SPACING.sm,
  },
  name: {
    color: COLORS.textPrimary,
    fontSize: 22,
    fontWeight: 'bold',
  },
  description: {
    color: COLORS.textPrimary,
    fontSize: 14,
    opacity: 0.9,
    marginTop: SPACING.xs,
  },
  frequencies: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: SPACING.md,
    gap: SPACING.xs,
  },
  freqTag: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: 12,
  },
  freqText: {
    color: COLORS.textPrimary,
    fontSize: 12,
  },
});
