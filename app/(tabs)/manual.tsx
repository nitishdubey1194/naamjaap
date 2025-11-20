import React, { useEffect } from "react";
import { View, Text, Pressable, StyleSheet, Vibration } from "react-native";
import { useAudioPlayer } from "expo-audio";
import { useCounterStore } from "@/hooks/use-counter-store";
import { useAudioStore } from "@/hooks/use-audio-store";
import { audioList } from "@/config/audioList";

export default function ManualCounterPage() {
  // Pull correct values from Zustand
  const count = useCounterStore((s) => s.count);
  const increment = useCounterStore((s) => s.increment);
  const loadToday = useCounterStore((s) => s.loadTodayCount);

  const { selectedAudio } = useAudioStore();
  const audioFile = audioList.find((a: { id: string }) => a.id === selectedAudio)?.file;
  const player = useAudioPlayer(audioFile);

  useEffect(() => {
    loadToday(); // Load today's count on mount
  }, []);

  const manualIncrement = () => {
    increment(); // update Zustand count

    Vibration.vibrate(10);
    const seek = selectedAudio === 'radha' ? 0.55 : 0
    try {
      player.seekTo(seek);
      player.play();
    } catch (e) {
      console.log("Audio play error:", e);
    }
  };

  return (
    <Pressable style={styles.container} onPress={manualIncrement}>
      <View style={styles.inner}>
        <Text style={styles.title}>🙏 Naam Jaap Counter 🙏</Text>
        <Text style={styles.count}>{count}</Text>
        <Text style={styles.subtitle}>Tap anywhere to chant</Text>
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
