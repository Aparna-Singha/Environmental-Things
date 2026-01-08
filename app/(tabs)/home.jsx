import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity,ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Home() {
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 80 }} 
      >

      <View style={styles.header}>
        <View style={styles.profileRow}>
          <Image
            source={{ uri: "https://i.pravatar.cc/100" }}
            style={styles.avatar}
          />
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.name}>Ludmila</Text>
            {/* Progress slider */}
            <View style={styles.progressTrack}>
              <View style={styles.progressFill} />
              <View style={styles.progressDot} />
            </View>
          </View>
        </View>

        <View style={styles.topButton}>
          <Ionicons name="notifications-outline" size={24} color="#445" />
        </View>
      </View>

      {/* -------- STATISTIC BOXES -------- */}
      <View style={styles.statsRow}>
        {/* Trees */}
        <View style={styles.statCard}>
          <View style={styles.iconCircle}>
            <Ionicons name="leaf-outline" size={22} color="#3c6" />
          </View>
          <Text style={styles.statLabel}>Trees</Text>
          <Text style={styles.statValue}>11,234</Text>
        </View>

        {/* Total CO2 */}
        <View style={[styles.statCard, styles.greenCard]}>
          <View style={styles.iconCircleDark}>
            <Ionicons name="cloud-outline" size={22} color="#fff" />
          </View>
          <Text style={styles.statLabelDark}>Total CO2</Text>
          <Text style={styles.statValueDark}>0.04 mg/m³</Text>
        </View>
      </View>

      {/* -------- TITLE -------- */}
      <Text style={styles.sectionTitle}>CO2 risk statistic</Text>

      {/* -------- PERIOD SWITCH -------- */}
      <View style={styles.periodSwitch}>
        {["D", "W", "M", "Y"].map((t, i) => (
          <View
            key={i}
            style={[
              styles.periodButton,
              t === "D" && styles.periodActive
            ]}
          >
            <Text
              style={[
                styles.periodText,
                t === "D" && styles.periodTextActive
              ]}
            >
              {t}
            </Text>
          </View>
        ))}
      </View>

      {/* -------- CIRCLE GAUGE -------- */}
      <View style={styles.gaugeWrapper}>
        <View style={styles.gaugeCircle}>
          <Ionicons name="cloud-outline" size={32} color="#3c6" />
          <Text style={styles.gaugeLabel}>Today's CO2 level</Text>
          <Text style={styles.gaugeValue}>0.0409 mg/m³</Text>
        </View>
      </View>

      {/* -------- RISK INFO -------- */}
      <View style={styles.riskRow}>
        <Text style={styles.riskText}>
          Risk percentage: <Text style={styles.riskLow}>Low</Text>
        </Text> 
      </View> 
      <View>
        <Text
          style = {styles.sectionTitle2}
        >Green Stride</Text>
        <TouchableOpacity>

        </TouchableOpacity>
        <Text>June 20</Text>

      </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8faf8", paddingTop: 50 },

  /* ---------- HEADER ---------- */
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 22,
    alignItems: "center",
    marginBottom: 25,
  },
  profileRow: { flexDirection: "row", alignItems: "center" },
  avatar: { width: 55, height: 55, borderRadius: 40 },
  name: { fontSize: 20, fontWeight: "700", color: "#333" },

  progressTrack: {
    marginTop: 6,
    width: 120,
    height: 6,
    backgroundColor: "#dfe5df",
    borderRadius: 10,
  },
  progressFill: {
    width: "50%",
    height: 6,
    backgroundColor: "#8ad29b",
    borderRadius: 10,
  },
  progressDot: {
    position: "absolute",
    right: "48%",
    top: -4,
    width: 12,
    height: 12,
    borderRadius: 10,
    backgroundColor: "#8ad29b",
  },
  topButton: {
    width: 40,
    height: 40,
    backgroundColor: "#fff",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },

  /* ---------- STAT CARDS ---------- */
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 22,
  },
  statCard: {
    width: "47%",
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 18,
    elevation: 2,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 50,
    backgroundColor: "#e8f7ee",
    justifyContent: "center",
    alignItems: "center",
  },
  iconCircleDark: {
    width: 42,
    height: 42,
    borderRadius: 50,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  statLabel: { fontSize: 16, color: "#333", marginTop: 10 },
  statValue: { fontSize: 22, fontWeight: "700", color: "#333", marginTop: 6 },

  greenCard: {
    backgroundColor: "#dff4dd",
  },
  statLabelDark: { fontSize: 16, color: "#222", marginTop: 10 },
  statValueDark: { fontSize: 22, fontWeight: "700", color: "#222", marginTop: 6 },

  /* ---------- SECTION TITLE ---------- */
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 25,
    paddingHorizontal: 22,
    color: "#222",
  },
  sectionTitle2: {
    fontSize: 25,
    fontWeight: "300",
    // marginTop: 25,
    paddingHorizontal: 22,
    color: "#222",
  },

  /* ---------- TIMELINE SWITCH ---------- */
  periodSwitch: {
    flexDirection: "row",
    marginTop: 12,
    paddingHorizontal: 22,
  },
  periodButton: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
    marginRight: 8,
  },
  periodActive: {
    backgroundColor: "#000",
  },
  periodText: {
    fontSize: 14,
    color: "#555",
  },
  periodTextActive: {
    color: "#fff",
  },

  /* ---------- GAUGE ---------- */
  gaugeWrapper: {
    alignItems: "center",
    marginVertical: 25,
  },
  gaugeCircle: {
    width: 250,
    height: 250,
    borderRadius: 150,
    borderWidth: 14,
    borderColor: "#cfe9d5",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f7faf7",
  },
  gaugeLabel: { marginTop: 12, fontSize: 14, color: "#444" },
  gaugeValue: { marginTop: 6, fontSize: 22, fontWeight: "700", color: "#222" },

  /* ---------- RISK ---------- */
  riskRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 22,
    marginBottom: 20,
  },
  riskText: { fontSize: 16, color: "#444" },
  riskLow: { color: "#2da866", fontWeight: "600" },
  allBtn: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    elevation: 2,
  },
  allBtnText: { fontSize: 14, color: "#333" },

  /* ---------- BOTTOM NAV ---------- */
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 18,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    backgroundColor: "#fff",
    elevation: 8,
  },
  scanBtn: {
    width: 60,
    height: 60,
    borderRadius: 40,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
});