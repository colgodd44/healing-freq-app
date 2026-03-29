import React from 'react';
import { View, Text, StyleSheet, Switch, ScrollView, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { COLORS, SPACING } from '../constants';

export const SettingsScreen: React.FC = () => {
  const { backgroundPlay, setBackgroundPlay } = useApp();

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
            <Text style={styles.title}>Settings</Text>
            <Text style={styles.subtitle}>Customize your experience</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Playback</Text>
            <View style={styles.settingCard}>
              <View style={styles.settingRow}>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Background Play</Text>
                  <Text style={styles.settingDesc}>
                    Continue playing when app is minimized
                  </Text>
                </View>
                <Switch
                  value={backgroundPlay}
                  onValueChange={setBackgroundPlay}
                  trackColor={{ false: COLORS.surfaceLight, true: COLORS.primary }}
                  thumbColor={COLORS.textPrimary}
                />
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <View style={styles.settingCard}>
              <View style={styles.aboutRow}>
                <Text style={styles.aboutLabel}>Version</Text>
                <Text style={styles.aboutValue}>1.0.0</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.aboutRow}>
                <Text style={styles.aboutLabel}>App Name</Text>
                <Text style={styles.aboutValue}>HealingFreq</Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Information</Text>
            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>About Healing Frequencies</Text>
              <Text style={styles.infoText}>
                Healing frequencies are sound frequencies that some believe can
                promote physical and emotional well-being. The concept is based
                on the idea that everything in the universe vibrates at specific
                frequencies, and that certain frequencies can positively affect
                human health.
              </Text>
              <Text style={styles.infoTitle}>Common Frequencies</Text>
              <Text style={styles.infoList}>
                • 174 Hz - Pain relief{'\n'}
                • 285 Hz - Tissue repair{'\n'}
                • 396 Hz - Liberation from fear{'\n'}
                • 417 Hz - Facilitates change{'\n'}
                • 432 Hz - Natural harmony{'\n'}
                • 528 Hz - DNA repair{'\n'}
                • 639 Hz - Relationship harmony{'\n'}
                • 741 Hz - Intuition expansion{'\n'}
                • 852 Hz - Spiritual clarity{'\n'}
                • 963 Hz - Divine connection
              </Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Disclaimer</Text>
            <View style={styles.disclaimerCard}>
              <Text style={styles.disclaimerText}>
                This app is for informational and relaxation purposes only. It
                is not intended to diagnose, treat, cure, or prevent any
                disease. If you have health concerns, please consult a
                healthcare professional.
              </Text>
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Made with 💜 for your well-being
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
  section: {
    marginTop: SPACING.lg,
  },
  sectionTitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  settingCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.md,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingInfo: {
    flex: 1,
    marginRight: SPACING.md,
  },
  settingLabel: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '500',
  },
  settingDesc: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginTop: SPACING.xs,
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  aboutLabel: {
    color: COLORS.textPrimary,
    fontSize: 16,
  },
  aboutValue: {
    color: COLORS.textSecondary,
    fontSize: 16,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.surfaceLight,
    marginVertical: SPACING.xs,
  },
  infoCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.md,
  },
  infoTitle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: SPACING.sm,
  },
  infoText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 22,
    marginBottom: SPACING.md,
  },
  infoList: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 26,
  },
  disclaimerCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.md,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.warning,
  },
  disclaimerText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
  footer: {
    alignItems: 'center',
    marginTop: SPACING.xl,
    paddingVertical: SPACING.lg,
  },
  footerText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
});
