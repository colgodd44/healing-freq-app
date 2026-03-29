import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { PresetCard } from '../components';
import { useApp } from '../context/AppContext';
import { COLORS, SPACING, PRESETS } from '../constants';

export const PresetsScreen: React.FC = () => {
  const navigation = useNavigation();
  const { loadPreset } = useApp();

  const handlePresetPress = (presetId: string) => {
    const preset = PRESETS.find((p) => p.id === presetId);
    if (preset) {
      loadPreset(preset.frequencies);
      (navigation as any).navigate('Home');
    }
  };

  return (
    <LinearGradient
      colors={[COLORS.background, COLORS.surface]}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Presets</Text>
            <Text style={styles.subtitle}>
              Curated frequency combinations for your needs
            </Text>
          </View>

          <View style={styles.presetsGrid}>
            {PRESETS.map((preset) => (
              <PresetCard
                key={preset.id}
                preset={preset}
                onPress={() => handlePresetPress(preset.id)}
              />
            ))}
          </View>

          <View style={styles.infoSection}>
            <Text style={styles.infoTitle}>How It Works</Text>
            <View style={styles.infoCard}>
              <Text style={styles.infoText}>
                Different frequencies affect the body and mind in various ways.
                Healing frequencies are believed to promote physical and
                emotional well-being by creating resonance with the body's
                natural vibrations.
              </Text>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.infoCardTitle}>Popular Frequencies</Text>
              <Text style={styles.infoItem}>• 432 Hz - Natural resonance</Text>
              <Text style={styles.infoItem}>• 528 Hz - DNA repair</Text>
              <Text style={styles.infoItem}>• 174 Hz - Pain relief</Text>
              <Text style={styles.infoItem}>• 639 Hz - Relationship harmony</Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  header: {
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 16,
    marginTop: SPACING.xs,
  },
  presetsGrid: {
    gap: SPACING.sm,
  },
  infoSection: {
    marginTop: SPACING.xl,
  },
  infoTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: SPACING.md,
  },
  infoCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  infoText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },
  infoCardTitle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: SPACING.sm,
  },
  infoItem: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginVertical: SPACING.xs,
  },
});
