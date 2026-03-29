import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TimerDisplay } from '../components';
import { useApp } from '../context/AppContext';
import { COLORS, SPACING } from '../constants';

const TIMER_PRESETS = [5, 10, 15, 30, 45, 60];

export const TimerScreen: React.FC = () => {
  const { timer, setTimer, startTimer, stopTimer, resetTimer } = useApp();

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    return `${mins} min`;
  };

  const handleSetDuration = (minutes: number) => {
    setTimer(minutes * 60);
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
            <Text style={styles.title}>Sleep Timer</Text>
            <Text style={styles.subtitle}>
              Set a timer to auto-stop playback
            </Text>
          </View>

          <TimerDisplay remaining={timer.remaining} duration={timer.duration} />

          <View style={styles.controlsSection}>
            {!timer.isRunning ? (
              <TouchableOpacity
                style={styles.startButton}
                onPress={startTimer}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={[COLORS.primary, COLORS.gradientEnd]}
                  style={styles.buttonGradient}
                >
                  <Text style={styles.buttonText}>Start Timer</Text>
                </LinearGradient>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.stopButton}
                onPress={stopTimer}
                activeOpacity={0.8}
              >
                <Text style={styles.buttonText}>Stop Timer</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={styles.resetButton}
              onPress={resetTimer}
              activeOpacity={0.8}
            >
              <Text style={styles.resetButtonText}>Reset</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.presetsSection}>
            <Text style={styles.presetsTitle}>Quick Presets</Text>
            <View style={styles.presetsGrid}>
              {TIMER_PRESETS.map((minutes) => (
                <TouchableOpacity
                  key={minutes}
                  style={[
                    styles.presetButton,
                    timer.duration === minutes * 60 && styles.presetButtonActive,
                  ]}
                  onPress={() => handleSetDuration(minutes)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.presetButtonText,
                      timer.duration === minutes * 60 &&
                        styles.presetButtonTextActive,
                    ]}
                  >
                    {formatDuration(minutes * 60)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.tipSection}>
            <Text style={styles.tipTitle}>💡 Tip</Text>
            <Text style={styles.tipText}>
              Set the timer before sleeping to automatically stop playback after
              you fall asleep. This helps conserve battery and ensures
              uninterrupted rest.
            </Text>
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
  controlsSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.md,
    marginTop: SPACING.lg,
  },
  startButton: {
    borderRadius: 30,
    overflow: 'hidden',
  },
  buttonGradient: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
  },
  stopButton: {
    backgroundColor: COLORS.error,
    borderRadius: 30,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
  },
  buttonText: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: 'bold',
  },
  resetButton: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  resetButtonText: {
    color: COLORS.textSecondary,
    fontSize: 16,
  },
  presetsSection: {
    marginTop: SPACING.xl,
  },
  presetsTitle: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '600',
    marginBottom: SPACING.md,
  },
  presetsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  presetButton: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  presetButtonActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.surfaceLight,
  },
  presetButtonText: {
    color: COLORS.textSecondary,
    fontSize: 16,
  },
  presetButtonTextActive: {
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  tipSection: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.md,
    marginTop: SPACING.xl,
  },
  tipTitle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: SPACING.sm,
  },
  tipText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },
});
