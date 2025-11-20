import { useKeepAwake } from "expo-keep-awake";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useAudioPlayer } from "expo-audio";
import { useCounterStore } from "@/hooks/use-counter-store";
import { useAudioStore } from "@/hooks/use-audio-store";
import { audioList } from "@/config/audioList";
type AudioKey = "radha" | "radha2" | "ram" | "simran";

export default function AutoCounterPage() {
  useKeepAwake();

  const { count, increment, loadTodayCount } = useCounterStore();
  const { selectedAudio } = useAudioStore();

  const [autoMode, setAutoMode] = useState(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const soundLoopRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const audioFile = audioList.find((a) => a.id === selectedAudio)?.file;
  const player = useAudioPlayer(audioFile);

  // Central audio timing map — single source of truth
  const audioConfig: Record<AudioKey, { seek: number; interval: number; countInterval: number }> = {
      radha: { seek: 0.3, interval: 18000, countInterval: 1000 },
      radha2: { seek: 0.45, interval: 1200, countInterval: 1000 },
      ram: { seek: 4.5, interval: 13000, countInterval: 1000 },
      simran: { seek: 0, interval: 9400, countInterval: 1800 },
    };


  const selectedAudioKey = selectedAudio as AudioKey;
  const { seek, interval, countInterval } = audioConfig[selectedAudioKey] || audioConfig["radha"];

  // Load count once
  useEffect(() => {
    loadTodayCount();
  }, []);

  const playSound = useCallback(() => {
    try {
      player.loop = true;
      player.seekTo(seek);
      player.play();
    } catch (err) {
      console.log("Audio play error:", err);
    }
  }, [player, seek]);

  const toggleAuto = () => {
    setAutoMode((prev) => {
      if (prev) player.pause();
      return !prev;
    });
  };

  const clearAll = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (soundLoopRef.current) clearInterval(soundLoopRef.current);
  };

  useEffect(() => {
    clearAll();

    if (!autoMode) return;

    // Immediate start
    increment();
    playSound();

    // Count auto increment
    intervalRef.current = setInterval(increment, countInterval);

    // Sound loop
    soundLoopRef.current = setInterval(playSound, interval);

    return clearAll;
  }, [autoMode, increment, playSound, interval, countInterval]);

  return (
    <Pressable style={styles.container} onPress={toggleAuto}>
      <View style={styles.inner}>
        <Text style={styles.title}>🙏 Naam Jaap Counter 🙏</Text>
        <Text style={styles.count}>{count}</Text>
        <Text style={styles.subtitle}>Tap anywhere to start/stop Auto Chant</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDF3E7",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  inner: { alignItems: "center" },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#8B0000",
    marginBottom: 16,
  },
  count: {
    fontSize: 110,
    fontWeight: "900",
    color: "#D97706",
    marginVertical: 20,
  },
  subtitle: {
    fontSize: 18,
    marginTop: 10,
    color: "#8B4513",
    fontWeight: "600",
  },
});
