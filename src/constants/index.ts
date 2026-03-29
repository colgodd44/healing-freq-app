export const COLORS = {
  primary: '#6B5B95',
  secondary: '#88B04B',
  accent: '#F7CAC9',
  background: '#1A1A2E',
  surface: '#16213E',
  surfaceLight: '#1F2B47',
  textPrimary: '#FFFFFF',
  textSecondary: '#A0A0B0',
  gradientStart: '#6B5B95',
  gradientEnd: '#2D1B4E',
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const FREQUENCIES = [
  { id: '1', name: 'Pain Relief', hz: 174, description: 'Foundation frequency for pain relief and anesthesia', category: 'healing' as const },
  { id: '2', name: 'Tissue Repair', hz: 285, description: 'Stimulates tissue repair and healing', category: 'healing' as const },
  { id: '3', name: 'Liberation', hz: 396, description: 'Releases fear, guilt, and trauma', category: 'solfege' as const },
  { id: '4', name: 'Transformation', hz: 417, description: 'Facilitates change and positive outcomes', category: 'solfege' as const },
  { id: '5', name: 'Nature Frequency', hz: 432, description: 'Natural resonance, promotes deep relaxation', category: 'healing' as const },
  { id: '6', name: 'Nitric Oxide', hz: 440, description: 'Enhances cellular communication', category: 'healing' as const },
  { id: '7', name: 'DNA Repair', hz: 528, description: 'Known as the Love Frequency, repairs DNA', category: 'solfege' as const },
  { id: '8', name: 'Harmony', hz: 639, description: 'Enhances relationships and connection', category: 'solfege' as const },
  { id: '9', name: 'Awakening', hz: 741, description: 'Expands intuition and expression', category: 'solfege' as const },
  { id: '10', name: 'Clarity', hz: 852, description: 'Restores spiritual clarity and truth', category: 'solfege' as const },
  { id: '11', name: 'Divine Energy', hz: 963, description: 'Activates crown chakra, highest vibration', category: 'solfege' as const },
];

export const PRESETS = [
  {
    id: 'sleep',
    name: 'Sleep',
    icon: '🌙',
    description: 'Relaxing frequencies for deep, restful sleep',
    frequencies: ['5', '7', '9'],
    gradient: ['#1a1a2e', '#16213e'],
  },
  {
    id: 'focus',
    name: 'Focus',
    icon: '🎯',
    description: 'Enhance concentration and mental clarity',
    frequencies: ['6', '7', '11'],
    gradient: ['#6B5B95', '#2D1B4E'],
  },
  {
    id: 'anxiety',
    name: 'Anxiety Relief',
    icon: '🧘',
    description: 'Calming tones to reduce stress and anxiety',
    frequencies: ['1', '3', '4'],
    gradient: ['#88B04B', '#6B5B95'],
  },
  {
    id: 'healing',
    name: 'Full Healing',
    icon: '✨',
    description: 'Complete healing experience with all frequencies',
    frequencies: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'],
    gradient: ['#F7CAC9', '#6B5B95'],
  },
];
