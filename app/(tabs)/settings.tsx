import React from "react";
import { View, Text, Pressable, StyleSheet, FlatList } from "react-native";
import { audioList } from "@/config/audioList";
import { useAudioStore } from "@/hooks/use-audio-store";

export default function AudioSettingsPage() {
  const { selectedAudio, setSelectedAudio } = useAudioStore();

  const handleSelect = (id: string) => {
    setSelectedAudio(id);
  };

  return (
    <View style={styles.container}>
      <View style={{padding:10}} />
      <Text style={styles.title}>🎵 Select Chant Audio</Text>

      <FlatList
        data={audioList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={[
              styles.item,
              selectedAudio === item.id && styles.activeItem,
            ]}
            onPress={() => handleSelect(item.id)}
          >
            <Text
              style={[
                styles.itemText,
                selectedAudio === item.id && styles.activeText,
              ]}
            >
              {item.name}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8E7",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
  item: {
    padding: 18,
    backgroundColor: "#FFF",
    borderRadius: 12,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: "#EEE",
  },
  activeItem: {
    backgroundColor: "#F6E6D2",
    borderColor: "#D97706",
  },
  itemText: {
    fontSize: 18,
    color: "#444",
  },
  activeText: {
    color: "#8B4513",
    fontWeight: "700",
  },
});
