import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { Audio } from 'expo-av';
import { Platform } from 'react-native';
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

const createAudioContext = (): any => {
  if (typeof window !== 'undefined' && window.AudioContext) {
    return new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  return null;
};

const generateSineWaveBase64 = (frequency: number, duration: number): string => {
  const sampleRate = 44100;
  const numSamples = sampleRate * duration;
  const samples = new Int16Array(numSamples);
  
  for (let i = 0; i < numSamples; i++) {
    const sample = Math.sin(2 * Math.PI * frequency * i / sampleRate);
    samples[i] = Math.floor(sample * 16000);
  }
  
  const wavBuffer = createWavBuffer(samples, sampleRate);
  return arrayBufferToBase64(wavBuffer);
};

const createWavBuffer = (samples: Int16Array, sampleRate: number): ArrayBuffer => {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  
  const writeString = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };
  
  writeString(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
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
  view.setUint32(40, samples.length * 2, true);
  
  for (let i = 0; i < samples.length; i++) {
    view.setInt16(44 + i * 2, samples[i], true);
  }
  
  return buffer;
};

const arrayBufferToBase64 = (buffer: ArrayBuffer): string => {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
};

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
  const audioContextRef = useRef<any>(null);
  const oscillatorRef = useRef<any>(null);
  const gainNodeRef = useRef<any>(null);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const initAudio = async () => {
      try {
        await Audio.setAudioModeAsync({
          playsInSilentModeIOS: true,
          staysActiveInBackground: true,
          shouldDuckAndroid: true,
        });
      } catch (error) {
        console.log('Audio mode error:', error);
      }
    };
    initAudio();
  }, []);

  const stopCurrentSound = useCallback(async () => {
    try {
      if (oscillatorRef.current) {
        oscillatorRef.current.stop();
        oscillatorRef.current.disconnect();
        oscillatorRef.current = null;
      }
      if (gainNodeRef.current) {
        gainNodeRef.current.disconnect();
        gainNodeRef.current = null;
      }
      if (soundRef.current) {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
        soundRef.current = null;
      }
    } catch (error) {
      console.log('Error stopping sound:', error);
    }
  }, []);

  const generateToneWeb = useCallback((hz: number, vol: number) => {
    try {
      stopCurrentSound();
      
      if (!audioContextRef.current) {
        audioContextRef.current = createAudioContext();
      }
      
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(hz, ctx.currentTime);
      gainNode.gain.setValueAtTime(vol, ctx.currentTime);
      
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      oscillator.start();
      
      oscillatorRef.current = oscillator;
      gainNodeRef.current = gainNode;
    } catch (error) {
      console.log('Web audio error:', error);
    }
  }, [stopCurrentSound]);

  const generateToneNative = useCallback(async (hz: number, vol: number) => {
    try {
      await stopCurrentSound();
      
      const base64Audio = generateSineWaveBase64(hz, 2);
      const uri = `data:audio/wav;base64,${base64Audio}`;
      
      const { sound } = await Audio.Sound.createAsync(
        { uri },
        { shouldPlay: false, isLooping: true, volume: vol }
      );
      
      soundRef.current = sound;
      await sound.playAsync();
    } catch (error) {
      console.log('Native audio error:', error);
    }
  }, [stopCurrentSound]);

  const togglePlay = useCallback(async () => {
    if (isPlaying) {
      if (Platform.OS === 'web') {
        if (oscillatorRef.current) {
          oscillatorRef.current.stop();
        }
      } else {
        if (soundRef.current) {
          await soundRef.current.pauseAsync();
        }
      }
      setIsPlaying(false);
    } else {
      if (currentFrequency) {
        if (Platform.OS === 'web') {
          generateToneWeb(currentFrequency.hz, volume);
        } else {
          await generateToneNative(currentFrequency.hz, volume);
        }
        setIsPlaying(true);
      }
    }
  }, [isPlaying, currentFrequency, volume, generateToneWeb, generateToneNative]);

  const setCurrentFrequency = useCallback((freq: Frequency) => {
    setCurrentFrequencyState(freq);
    setIsPlaying(false);
    if (Platform.OS === 'web') {
      if (isPlaying) {
        generateToneWeb(freq.hz, volume);
      }
    } else {
      if (isPlaying) {
        generateToneNative(freq.hz, volume);
      }
    }
  }, [volume, isPlaying, generateToneWeb, generateToneNative]);

  const setVolume = useCallback((vol: number) => {
    setVolumeState(vol);
    if (Platform.OS === 'web' && gainNodeRef.current) {
      gainNodeRef.current.gain.setValueAtTime(vol, audioContextRef.current?.currentTime || 0);
    } else if (soundRef.current) {
      soundRef.current.setVolumeAsync(vol);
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
