import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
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

      {/* -------- GREEN STRIDE SECTION -------- */}
      <View style={styles.greenStrideSection}>
        {/* Header */}
        <View style={styles.greenStrideHeader}>
          <Text style={styles.greenStrideTitle}>Green Stride</Text>
          <View style={styles.dateContainer}>
            <Ionicons name="calendar-outline" size={18} color="#666" />
            <Text style={styles.dateText}>June 20</Text>
          </View>
        </View>

        {/* Stats and Visualization */}
        <View style={styles.visualizationContainer}>
          {/* Left side - Planted stats and circular visualization */}
          <View style={styles.leftSection}>
            <Text style={styles.plantedText}>
              Planted: <Text style={styles.plantedPercent}>34%</Text>
            </Text>
            
            {/* Circular tree visualization */}
            <View style={styles.circleVisualization}>
              {/* Render tree icons in circular pattern */}
              {renderTreeIcons()}
              {/* Center circle */}
              <View style={styles.centerCircle}>
                <View style={styles.centerDot} />
              </View>
            </View>
          </View>

          {/* Right side - 3D mode toggle and image */}
          <View style={styles.rightSection}>
            <TouchableOpacity style={styles.switchButton}>
              <Text style={styles.switchText}>Switch to 3D mode</Text>
              <Ionicons name="arrow-forward" size={16} color="#333" />
            </TouchableOpacity>
            
            <View style={styles.threeDPreview}>
              <Image
                source={{ uri: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop" }}
                style={styles.threeDImage}
              />
              <View style={styles.treeOverlay}>
                <Ionicons name="leaf" size={24} color="#2d8659" />
                <Ionicons name="leaf" size={20} color="#3ca76d" style={{ marginLeft: -8 }} />
                <Ionicons name="leaf" size={18} color="#5bc986" style={{ marginLeft: -6 }} />
              </View>
            </View>
          </View>
        </View>

        {/* Performance Section */}
        <View style={styles.performanceSection}>
          <Text style={styles.performanceTitle}>Your performance</Text>
          <Text style={styles.performanceSubtitle}>
            Your investment is susceptible to greater{"\n"}vulnerability from external influences.
          </Text>

          {/* Chart */}
          <View style={styles.chartContainer}>
            {/* Simple line chart representation */}
            <View style={styles.chartLines}>
              {/* Green line */}
              <View style={styles.greenLine} />
              {/* Gray line */}
              <View style={styles.grayLine} />
              {/* Green dot indicator */}
              <View style={styles.greenDot} />
              {/* Black dot indicator */}
              <View style={styles.blackDot} />
            </View>
          </View>

          {/* Legend */}
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <Ionicons name="leaf" size={18} color="#5bc986" />
              <Text style={styles.legendText}>Trees improvement</Text>
            </View>
            <View style={styles.legendItem}>
              <Ionicons name="cloud" size={18} color="#333" />
              <Text style={styles.legendText}>Air improvement</Text>
            </View>
          </View>
        </View>
      </View>

      </ScrollView>
    </View>
  );
}

// Helper function to render tree icons in circular pattern
function renderTreeIcons() {
  const trees = [];
  const radius = 70;
  const centerX = 85;
  const centerY = 85;
  const totalTrees = 40;

  for (let i = 0; i < totalTrees; i++) {
    const angle = (i / totalTrees) * 2 * Math.PI;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);
    
    // Color logic: first 14 are dark, next 14 are light green, rest are gray
    let color = "#d0d0d0"; // gray
    if (i < 14) {
      color = "#2d3e2d"; // dark
    } else if (i < 28) {
      color = "#8ad29b"; // light green
    }
    
    trees.push(
      <View
        key={i}
        style={[
          styles.treeIcon,
          {
            left: x,
            top: y,
          },
        ]}
      >
        <Ionicons name="caret-up" size={14} color={color} />
      </View>
    );
  }
  
  return trees;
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

  /* ---------- GREEN STRIDE SECTION ---------- */
  greenStrideSection: {
    backgroundColor: "#fff",
    marginHorizontal: 22,
    marginTop: 10,
    borderRadius: 20,
    padding: 20,
    elevation: 2,
    marginBottom: 20,
  },
  greenStrideHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  greenStrideTitle: {
    fontSize: 26,
    fontWeight: "300",
    color: "#222",
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  dateText: {
    fontSize: 14,
    color: "#666",
    marginLeft: 4,
  },

  /* Visualization Container */
  visualizationContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  leftSection: {
    flex: 1,
  },
  plantedText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 15,
  },
  plantedPercent: {
    color: "#5bc986",
    fontWeight: "600",
  },
  
  /* Circular Visualization */
  circleVisualization: {
    width: 170,
    height: 170,
    position: "relative",
  },
  treeIcon: {
    position: "absolute",
    width: 14,
    height: 14,
  },
  centerCircle: {
    position: "absolute",
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#333",
    top: 65,
    left: 65,
    justifyContent: "center",
    alignItems: "center",
  },
  centerDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#333",
  },

  /* Right Section - 3D Mode */
  rightSection: {
    flex: 1,
    marginLeft: 15,
  },
  switchButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    marginBottom: 15,
  },
  switchText: {
    fontSize: 12,
    color: "#333",
    fontWeight: "500",
  },
  threeDPreview: {
    width: "100%",
    height: 140,
    borderRadius: 16,
    overflow: "hidden",
    position: "relative",
  },
  threeDImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  treeOverlay: {
    position: "absolute",
    top: "50%",
    left: "50%",
    marginLeft: -20,
    marginTop: -12,
    flexDirection: "row",
    alignItems: "center",
  },

  /* Performance Section */
  performanceSection: {
    marginTop: 10,
  },
  performanceTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#222",
    marginBottom: 8,
  },
  performanceSubtitle: {
    fontSize: 13,
    color: "#666",
    lineHeight: 20,
    marginBottom: 20,
  },

  /* Chart */
  chartContainer: {
    height: 150,
    marginBottom: 20,
    position: "relative",
  },
  chartLines: {
    flex: 1,
    position: "relative",
  },
  greenLine: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: "#e8f7ee",
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    borderBottomRightRadius: 30,
  },
  grayLine: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 50,
    backgroundColor: "#e8e8e8",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    borderBottomRightRadius: 20,
  },
  greenDot: {
    position: "absolute",
    right: 20,
    top: 30,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#5bc986",
    borderWidth: 2,
    borderColor: "#fff",
  },
  blackDot: {
    position: "absolute",
    right: 20,
    bottom: 10,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#333",
    borderWidth: 2,
    borderColor: "#fff",
  },

  /* Legend */
  legend: {
    flexDirection: "row",
    justifyContent: "flex-start",
    gap: 30,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  legendText: {
    fontSize: 13,
    color: "#666",
  },
});