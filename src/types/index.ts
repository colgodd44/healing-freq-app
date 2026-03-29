export interface Frequency {
  id: string;
  name: string;
  hz: number;
  description: string;
  category: 'healing' | 'solfege' | 'binaural';
}

export interface Preset {
  id: string;
  name: string;
  icon: string;
  description: string;
  frequencies: string[];
  gradient: string[];
}

export interface TimerState {
  duration: number;
  remaining: number;
  isRunning: boolean;
}

export interface AppState {
  currentFrequency: Frequency | null;
  isPlaying: boolean;
  volume: number;
  timer: TimerState;
  backgroundPlay: boolean;
}
