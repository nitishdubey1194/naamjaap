import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function AboutPage() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.centerContent}>
      <View style={styles.inner}>
        <Text style={styles.title}>🙏 Naam Jaap Counter 🙏</Text>
        <Text style={styles.subtitle}>v1.0.2</Text>

        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.text}>
          A simple devotional app to track your daily Naam Jaap. Chant "Radha Radha", "Ram Ram" and maintain a peaceful rhythm every day.
        </Text>

        <Text style={styles.sectionTitle}>Features</Text>
        <Text style={styles.text}>
          • Manual & Auto count{"\n"}
          • Spiritual sound{"\n"}
          • Devotional theme{"\n"}
          • Daily / Monthly / Yearly stats{"\n"}
          • Works offline
        </Text>

        <Text style={styles.sectionTitle}>Contact</Text>
        <Text style={styles.text}>
          WhatsApp: +91 9419245504
        </Text>

        <Text style={styles.footer}>✨ Stay blessed ✨</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDF3E7",
  },
  inner: {
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    alignContent: "center"
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#8B0000",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: "#8B4513",
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#D97706",
    alignSelf: "flex-start",
    marginTop: 14,
    marginBottom: 4,
  },
  text: {
    fontSize: 14,
    color: "#5A3E2B",
    lineHeight: 20,
    marginBottom: 8,
  },
  footer: {
    marginTop: 18,
    fontSize: 14,
    color: "#8B4513",
    fontStyle: "italic",
    marginBottom: 20,
  },
  centerContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
});
