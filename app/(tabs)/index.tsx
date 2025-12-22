import React, { useState, useEffect, useRef, useCallback } from "react";
import { View, Text, Pressable, StyleSheet, Switch, Vibration } from "react-native";
import { useKeepAwake } from "expo-keep-awake";
import { useAudioPlayer } from "expo-audio";
import { useCounterStore } from "@/hooks/use-counter-store";
import { useAudioStore } from "@/hooks/use-audio-store";
import { audioList } from "@/config/audioList";

type AudioKey = "radha" | "radha2" | "ram" | "simran" | "kelikunj";

export default function AutoCounterPage() {
  useKeepAwake();

  const { count, increment, loadTodayCount } = useCounterStore();
  const { selectedAudio } = useAudioStore();

  const [autoMode, setAutoMode] = useState(false);
  const [on108Action, setOn108Action] = useState<"vibrate" | "stop">("vibrate");

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const soundLoopRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const latestCountRef = useRef<number>(0); // independent ref for 108 check

  const audioFile = audioList.find((a) => a.id === selectedAudio)?.file;
  const player = useAudioPlayer(audioFile);

  const audioConfig: Record<AudioKey, { seek: number; interval: number; countInterval: number }> = {
    radha: { seek: 0.3, interval: 18000, countInterval: 1000 },
    radha2: { seek: 0.45, interval: 1200, countInterval: 1000 },
    ram: { seek: 4.5, interval: 13000, countInterval: 1000 },
    simran: { seek: 0, interval: 9400, countInterval: 1800 },
    kelikunj: { seek: 0.5, interval: 25000, countInterval: 900 },
  };

  const selectedAudioKey = selectedAudio as AudioKey;
  const { seek, interval, countInterval } = audioConfig[selectedAudioKey] || audioConfig["radha"];

  useEffect(() => {
    loadTodayCount();
    latestCountRef.current = 0;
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

  const clearAll = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (soundLoopRef.current) clearInterval(soundLoopRef.current);
  };

  const toggleAuto = () => {
    setAutoMode((prev) => {
      if (prev) player.pause();
      return !prev;
    });
  };

  // Increment with independent ref for 108 check
  const incrementWithCheck = useCallback(() => {
    increment();
    latestCountRef.current += 1;

    if (latestCountRef.current >= 108) {
      if (on108Action === "vibrate") {
        Vibration.vibrate(1000);
      } else if (on108Action === "stop") {
        setAutoMode(false);
        player.pause();
      }
      // Optional: reset count if desired
      latestCountRef.current = 0;
    }
  }, [increment, on108Action, player]);

  // Auto mode effect
  useEffect(() => {
    clearAll();

    if (!autoMode) return;

    // Immediate first increment
    incrementWithCheck();
    playSound();

    // Set intervals for auto counting
    intervalRef.current = setInterval(incrementWithCheck, countInterval);
    soundLoopRef.current = setInterval(playSound, interval);

    return clearAll;
  }, [autoMode, incrementWithCheck, playSound, interval, countInterval]);

  return (
    <View style={{ flex: 1, backgroundColor: "#FDF3E7" }}>
    {/* Floating toggle at top right */}
    <View style={styles.floatingToggle}>
      <Text style={{ fontWeight: "600", color: "#8B4513", marginRight: 8 }}>
        On 108: {on108Action === "stop" ? "Stop" : "Vibrate"}
      </Text>
      <Switch
        value={on108Action === "stop"}
        onValueChange={(val) => setOn108Action(val ? "stop" : "vibrate")}
      />
    </View>

    {/* Main counter area */}
    <Pressable
      style={styles.container}
      onPress={() => {
        toggleAuto();
      }}
    >
      <View style={styles.inner}>
        <Text style={styles.title}>🙏 Naam Jaap Counter 🙏</Text>
        <Text style={styles.count}>{count}</Text>
        <Text style={styles.subtitle}>Tap anywhere to start/stop Auto Chant</Text>
      </View>
    </Pressable>
  </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    textAlign: "center",
  },
  floatingToggle: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    position: "absolute",
    top: 40,
    right: 20,
    zIndex: 10,
    backgroundColor: "#FFF8E1",
    padding: 8,
  },
});

