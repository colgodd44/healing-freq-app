import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Waveform, FrequencyCard, PlayButton } from '../components';
import { useApp } from '../context/AppContext';
import { COLORS, SPACING, FREQUENCIES } from '../constants';

export const HomeScreen: React.FC = () => {
  const {
    currentFrequency,
    isPlaying,
    volume,
    setCurrentFrequency,
    togglePlay,
    setVolume,
  } = useApp();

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
            <Text style={styles.title}>Healing Frequencies</Text>
            <Text style={styles.subtitle}>Select a frequency to begin</Text>
          </View>

          <View style={styles.playerSection}>
            <View style={styles.currentFrequency}>
              <Text style={styles.frequencyName}>
                {currentFrequency?.name || 'Select Frequency'}
              </Text>
              <Text style={styles.frequencyHz}>
                {currentFrequency ? `${currentFrequency.hz} Hz` : '---'}
              </Text>
              {currentFrequency && (
                <Text style={styles.frequencyDesc}>
                  {currentFrequency.description}
                </Text>
              )}
            </View>

            <Waveform isPlaying={isPlaying} frequency={currentFrequency?.hz || 0} />

            <View style={styles.playSection}>
              <PlayButton
                isPlaying={isPlaying}
                onPress={togglePlay}
                disabled={!currentFrequency}
              />
            </View>

            <View style={styles.volumeSection}>
              <Text style={styles.volumeLabel}>Volume</Text>
              <View style={styles.volumeSlider}>
                <TouchableOpacity
                  style={styles.volumeBtn}
                  onPress={() => setVolume(Math.max(0, volume - 0.1))}
                >
                  <Text style={styles.volumeBtnText}>−</Text>
                </TouchableOpacity>
                <View style={styles.volumeBar}>
                  <View
                    style={[
                      styles.volumeFill,
                      { width: `${volume * 100}%` },
                    ]}
                  />
                </View>
                <TouchableOpacity
                  style={styles.volumeBtn}
                  onPress={() => setVolume(Math.min(1, volume + 0.1))}
                >
                  <Text style={styles.volumeBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={styles.frequenciesSection}>
            <Text style={styles.sectionTitle}>All Frequencies</Text>
            {FREQUENCIES.map((freq) => (
              <FrequencyCard
                key={freq.id}
                frequency={freq}
                isSelected={currentFrequency?.id === freq.id}
                onPress={() => setCurrentFrequency(freq)}
              />
            ))}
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
  playerSection: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: SPACING.lg,
    marginVertical: SPACING.md,
  },
  currentFrequency: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  frequencyName: {
    color: COLORS.textPrimary,
    fontSize: 24,
    fontWeight: 'bold',
  },
  frequencyHz: {
    color: COLORS.primary,
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: SPACING.xs,
  },
  frequencyDesc: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  playSection: {
    alignItems: 'center',
    marginVertical: SPACING.lg,
  },
  volumeSection: {
    marginTop: SPACING.md,
  },
  volumeLabel: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginBottom: SPACING.sm,
  },
  volumeSlider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  volumeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  volumeBtnText: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: 'bold',
  },
  volumeBar: {
    flex: 1,
    height: 8,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 4,
    overflow: 'hidden',
  },
  volumeFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 4,
  },
  frequenciesSection: {
    marginTop: SPACING.md,
  },
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: SPACING.sm,
  },
});
