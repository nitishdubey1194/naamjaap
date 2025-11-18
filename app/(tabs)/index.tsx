import React, { useState, useEffect, useRef, useCallback } from "react";
import { View, Text, Pressable, StyleSheet, Vibration } from "react-native";
import { useAudioPlayer } from "expo-audio";
import { useCounterStore } from "@/hooks/use-counter-store";

const audioSource = require("../../assets/radha.mp3");

export default function AutoCounterPage() {
  const { count, increment, loadTodayCount } = useCounterStore();
  const [autoMode, setAutoMode] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const player = useAudioPlayer(audioSource);

  // Load today's count on mount
  useEffect(() => {
    loadTodayCount();
  }, [loadTodayCount]);

  const playSound = () => {
    try {
      player.seekTo(0.5);
      player.play();
    } catch (e) {
      console.log("Audio play error:", e);
    }
  };

  const autoIncrement = useCallback(() => {
    increment();
    playSound();
  }, [increment, playSound]);

  const handlePress = () => {
    setAutoMode((prev) => !prev);
  };


  useEffect(() => {
    if (autoMode) {
      autoIncrement(); // first increment
    }
  }, [autoMode]);
  useEffect(() => {
  if (autoMode) {
    intervalRef.current = setInterval(() => {
      autoIncrement();
    }, 1000);
  } else {
    if (intervalRef.current) clearInterval(intervalRef.current);
  }

  return () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };
}, [autoMode]);


  return (
    <Pressable style={styles.container} onPress={handlePress}>
      <View style={styles.inner}>
        <Text style={styles.title}>🙏 Naam Jaap Counter 🙏</Text>

        <Text style={styles.count}>{count}</Text>

        <Text style={styles.subtitle}>
          Tap anywhere to start/stop Auto Chant
        </Text>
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
  inner: {
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#8B0000",
    marginBottom: 16,
    textShadowColor: "rgba(139, 0, 0, 0.3)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  count: {
    fontSize: 110,
    fontWeight: "900",
    color: "#D97706",
    textShadowColor: "rgba(217, 119, 6, 0.4)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
    marginVertical: 20,
  },
  subtitle: {
    fontSize: 18,
    marginTop: 10,
    color: "#8B4513",
    fontWeight: "600",
  },
});
