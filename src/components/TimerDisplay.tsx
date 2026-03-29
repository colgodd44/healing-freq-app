import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING } from '../constants';

interface TimerDisplayProps {
  remaining: number;
  duration: number;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({ remaining, duration }) => {
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? remaining / duration : 0;
  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <View style={styles.container}>
      <View style={styles.circleContainer}>
        <View style={styles.backgroundCircle} />
        <View style={[styles.progressCircle, { 
          borderColor: COLORS.primary,
          borderRightColor: progress > 0.25 ? COLORS.primary : 'transparent',
          borderBottomColor: progress > 0.5 ? COLORS.primary : 'transparent',
          borderLeftColor: progress > 0.75 ? COLORS.primary : 'transparent',
          transform: [{ rotate: `${-90 + (1 - progress) * 360}deg` }],
        }]} />
        <View style={styles.innerCircle}>
          <Text style={styles.timeText}>{formatTime(remaining)}</Text>
          <Text style={styles.labelText}>remaining</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xl,
  },
  circleContainer: {
    width: 260,
    height: 260,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backgroundCircle: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    borderWidth: 8,
    borderColor: COLORS.surfaceLight,
  },
  progressCircle: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    borderWidth: 8,
  },
  innerCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeText: {
    color: COLORS.textPrimary,
    fontSize: 48,
    fontWeight: 'bold',
  },
  labelText: {
    color: COLORS.textSecondary,
    fontSize: 16,
    marginTop: SPACING.xs,
  },
});
