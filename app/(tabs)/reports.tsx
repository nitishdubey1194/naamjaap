import React, { useState, useCallback } from "react";
import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { getDailyReport, getMonthlyReport, getYearlyReport } from "../../store/useReports";

type ReportItem = { date?: string; month?: string; year?: string; count?: number; total?: number };

export default function ReportsPage() {
  const [tab, setTab] = useState<"daily" | "monthly" | "yearly">("daily");
  const [daily, setDaily] = useState<ReportItem[]>([]);
  const [monthly, setMonthly] = useState<ReportItem[]>([]);
  const [yearly, setYearly] = useState<ReportItem[]>([]);

  // AUTO REFRESH ON SCREEN VISIT
  useFocusEffect(
    useCallback(() => {
      setDaily(getDailyReport());
      setMonthly(getMonthlyReport());
      setYearly(getYearlyReport());
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Jaap Reports</Text>

      {/* Tabs */}
      <View style={styles.tabs}>
        <Pressable onPress={() => setTab("daily")} style={[styles.tab, tab === "daily" && styles.activeTab]}>
          <Text style={styles.tabText}>Daily</Text>
        </Pressable>

        <Pressable onPress={() => setTab("monthly")} style={[styles.tab, tab === "monthly" && styles.activeTab]}>
          <Text style={styles.tabText}>Monthly</Text>
        </Pressable>

        <Pressable onPress={() => setTab("yearly")} style={[styles.tab, tab === "yearly" && styles.activeTab]}>
          <Text style={styles.tabText}>Yearly</Text>
        </Pressable>
      </View>

      {/* Report List */}
      <ScrollView style={{ flex: 1 }}>
        {tab === "daily" &&
          daily.map((item, i) => (
            <View key={i} style={styles.card}>
              <Text style={styles.cardTitle}>{item.date}</Text>
              <Text style={styles.cardValue}>{item.count} Jaap</Text>
            </View>
          ))}

        {tab === "monthly" &&
          monthly.map((item, i) => (
            <View key={i} style={styles.card}>
              <Text style={styles.cardTitle}>{item.month}</Text>
              <Text style={styles.cardValue}>{item.total} Jaap</Text>
            </View>
          ))}

        {tab === "yearly" &&
          yearly.map((item, i) => (
            <View key={i} style={styles.card}>
              <Text style={styles.cardTitle}>{item.year}</Text>
              <Text style={styles.cardValue}>{item.total} Jaap</Text>
            </View>
          ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF3E0",
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
    color: "#8B0000",
  },
  tabs: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 15,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    backgroundColor: "#E5E5E5",
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: "#D97706",
  },
  tabText: {
    color: "#000",
    fontWeight: "600",
  },
  card: {
    backgroundColor: "#FFF",
    padding: 15,
    marginBottom: 10,
    borderRadius: 12,
    borderLeftWidth: 6,
    borderLeftColor: "#D97706",
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#8B4513",
  },
  cardValue: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 5,
    color: "#D97706",
  },
});
