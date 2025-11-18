import React, { useState } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";
import * as Haptics from "expo-haptics";

export default function CounterButton() {
  const [count, setCount] = useState(0);

  const increment = () => {
    Haptics.selectionAsync(); // optional haptic feedback
    setCount((prev) => prev + 1);
  };

  return (
    <Pressable
      onPress={increment}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
      ]}
    >
      <View style={styles.counterContainer}>
        <Text style={styles.countText}>{count}</Text>
        <Text style={styles.label}>Tap to Count</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 24,
    paddingHorizontal: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 180,
    minHeight: 120,
  },
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  counterContainer: {
    alignItems: "center",
  },
  countText: {
    fontSize: 48,
    fontWeight: "700",
    color: "#fff",
  },
  label: {
    fontSize: 16,
    color: "#e6e6e6",
    marginTop: 6,
  },
});
