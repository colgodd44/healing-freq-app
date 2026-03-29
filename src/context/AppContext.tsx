import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { Audio } from 'expo-av';
import { Frequency, TimerState } from '../types';
import { FREQUENCIES } from '../constants';

interface AppContextType {
  currentFrequency: Frequency | null;
  isPlaying: boolean;
  volume: number;
  timer: TimerState;
  backgroundPlay: boolean;
  currentFrequencies: Frequency[];
  setCurrentFrequency: (freq: Frequency) => void;
  togglePlay: () => Promise<void>;
  setVolume: (vol: number) => void;
  setTimer: (duration: number) => void;
  startTimer: () => void;
  stopTimer: () => void;
  resetTimer: () => void;
  setBackgroundPlay: (enabled: boolean) => void;
  loadPreset: (frequencyIds: string[]) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentFrequency, setCurrentFrequencyState] = useState<Frequency | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.7);
  const [timer, setTimerState] = useState<TimerState>({
    duration: 600,
    remaining: 600,
    isRunning: false,
  });
  const [backgroundPlay, setBackgroundPlayState] = useState(true);
  const [currentFrequencies, setCurrentFrequencies] = useState<Frequency[]>([]);
  
  const soundRef = useRef<Audio.Sound | null>(null);
  const oscillatorRef = useRef<any>(null);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const stopCurrentSound = useCallback(async () => {
    try {
      if (soundRef.current) {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
        soundRef.current = null;
      }
    } catch (error) {
      console.log('Error stopping sound:', error);
    }
  }, []);

  const generateTone = async (hz: number, vol: number) => {
    try {
      await stopCurrentSound();
      
      const { sound } = await Audio.Sound.createAsync(
        { uri: generateSineWaveUri(hz, 2) },
        { shouldPlay: true, isLooping: true, volume: vol }
      );
      
      soundRef.current = sound;
    } catch (error) {
      console.log('Error generating tone:', error);
    }
  };

  const generateSineWaveUri = (frequency: number, duration: number): string => {
    const sampleRate = 44100;
    const numSamples = sampleRate * duration;
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);
    
    const writeString = (offset: number, str: string) => {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    };
    
    writeString(0, 'RIFF');
    view.setUint32(4, 36 + numSamples * 2, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, 'data');
    view.setUint32(40, numSamples * 2, true);
    
    for (let i = 0; i < numSamples; i++) {
      const sample = Math.sin(2 * Math.PI * frequency * i / sampleRate);
      view.setInt16(44 + i * 2, sample * 16000, true);
    }
    
    const blob = new Blob([buffer], { type: 'audio/wav' });
    return URL.createObjectURL(blob);
  };

  const togglePlay = useCallback(async () => {
    if (isPlaying) {
      if (soundRef.current) {
        await soundRef.current.pauseAsync();
      }
      setIsPlaying(false);
    } else {
      if (currentFrequency && soundRef.current) {
        await soundRef.current.playAsync();
        setIsPlaying(true);
      } else if (currentFrequency) {
        await generateTone(currentFrequency.hz, volume);
        setIsPlaying(true);
      }
    }
  }, [isPlaying, currentFrequency, volume]);

  const setCurrentFrequency = useCallback((freq: Frequency) => {
    setCurrentFrequencyState(freq);
    setIsPlaying(false);
    if (soundRef.current) {
      generateTone(freq.hz, volume);
    }
  }, [volume]);

  const setVolume = useCallback(async (vol: number) => {
    setVolumeState(vol);
    if (soundRef.current) {
      await soundRef.current.setVolumeAsync(vol);
    }
  }, []);

  const setTimer = useCallback((duration: number) => {
    setTimerState(prev => ({
      ...prev,
      duration,
      remaining: duration,
    }));
  }, []);

  const startTimer = useCallback(() => {
    setTimerState(prev => ({ ...prev, isRunning: true }));
  }, []);

  const stopTimer = useCallback(() => {
    setTimerState(prev => ({ ...prev, isRunning: false }));
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  }, []);

  const resetTimer = useCallback(() => {
    stopTimer();
    setTimerState(prev => ({
      ...prev,
      remaining: prev.duration,
    }));
  }, [stopTimer]);

  const setBackgroundPlay = useCallback((enabled: boolean) => {
    setBackgroundPlayState(enabled);
  }, []);

  const loadPreset = useCallback((frequencyIds: string[]) => {
    const freqs = frequencyIds
      .map(id => FREQUENCIES.find(f => f.id === id))
      .filter((f): f is Frequency => f !== undefined);
    
    setCurrentFrequencies(freqs);
    if (freqs.length > 0) {
      setCurrentFrequency(freqs[0]);
    }
  }, []);

  useEffect(() => {
    if (timer.isRunning && timer.remaining > 0) {
      timerIntervalRef.current = setInterval(() => {
        setTimerState(prev => {
          if (prev.remaining <= 1) {
            stopTimer();
            togglePlay();
            return { ...prev, remaining: 0 };
          }
          return { ...prev, remaining: prev.remaining - 1 };
        });
      }, 1000);
    }

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, [timer.isRunning, timer.remaining, stopTimer, togglePlay]);

  useEffect(() => {
    return () => {
      stopCurrentSound();
    };
  }, [stopCurrentSound]);

  return (
    <AppContext.Provider
      value={{
        currentFrequency,
        isPlaying,
        volume,
        timer,
        backgroundPlay,
        currentFrequencies,
        setCurrentFrequency,
        togglePlay,
        setVolume,
        setTimer,
        startTimer,
        stopTimer,
        resetTimer,
        setBackgroundPlay,
        loadPreset,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
