import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

export default function Home() {
  // Button Handlers
  const handleSearch = () => {
    Alert.alert("Search", "Search functionality coming soon!");
  };

  const handleNotifications = () => {
    Alert.alert("Notifications", "You have 3 new notifications");
  };

  const handlePlant = () => {
    Alert.alert("Plant a Tree", "Navigate to plant a tree screen");
  };

  const handleStats = () => {
    Alert.alert("Statistics", "Navigate to detailed statistics");
  };

  const handleRewards = () => {
    Alert.alert("Rewards", "Check your earned rewards");
  };

  const handleShare = () => {
    Alert.alert("Share", "Share your progress with friends");
  };

  const handleSeeAll = () => {
    Alert.alert("See All", "View all CO2 statistics");
  };

  const handlePeriodChange = (period) => {
    Alert.alert("Period Changed", `Viewing data for: ${period}`);
  };

  const handleTreesCard = () => {
    Alert.alert("Trees", "View detailed tree statistics");
  };

  const handleCO2Card = () => {
    Alert.alert("CO2", "View detailed CO2 statistics");
  };

  const handleDatePicker = () => {
    Alert.alert("Date Picker", "Select a date to view data");
  };

  const handle3DMode = () => {
    Alert.alert("3D Mode", "Switching to 3D visualization");
  };

  const handleInfo = () => {
    Alert.alert(
      "Performance Info",
      "This chart shows your trees growth and air quality improvement over time."
    );
  };

  // Progress percentage (can be dynamic)
  const progressPercent = 50;

  // Quick Actions Data with handlers
  const quickActions = [
    { icon: "add-circle", label: "Plant", color: "#2d8659", onPress: handlePlant },
    { icon: "stats-chart", label: "Stats", color: "#5bc986", onPress: handleStats },
    { icon: "gift", label: "Rewards", color: "#f5a623", onPress: handleRewards },
    { icon: "share-social", label: "Share", color: "#667", onPress: handleShare },
  ];

  return (
    <View style={styles.container}>
      {/* Background Gradient */}
      <LinearGradient
        colors={["#f0f7f0", "#f8faf8", "#ffffff"]}
        style={styles.backgroundGradient}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* -------- HEADER -------- */}
        <View style={styles.header}>
          <View style={styles.profileRow}>
            <View style={styles.avatarContainer}>
              <Image
                source={{ uri: "https://i.pravatar.cc/100" }}
                style={styles.avatar}
              />
              <View style={styles.onlineIndicator} />
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.greeting}>Welcome back 👋</Text>
              <Text style={styles.name}>Ludmila</Text>
              
              {/* ===== FIXED PROGRESS SECTION ===== */}
              <View style={styles.progressWrapper}>
                <View style={styles.progressBarContainer}>
                  <View style={styles.progressTrack}>
                    <LinearGradient
                      colors={["#5bc986", "#2d8659"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={[styles.progressFill, { width: `${progressPercent}%` }]}
                    />
                  </View>
                  {/* Progress Dot - positioned based on progress */}
                  <View 
                    style={[
                      styles.progressDot, 
                      { left: `${progressPercent}%`, marginLeft: -6 }
                    ]} 
                  />
                </View>
                <View style={styles.levelBadge}>
                  <Text style={styles.levelText}>Lvl 12</Text>
                </View>
              </View>
              {/* ===== END FIXED PROGRESS SECTION ===== */}
              
            </View>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity 
              style={styles.topButton} 
              onPress={handleSearch}
              activeOpacity={0.7}
            >
              <Ionicons name="search-outline" size={22} color="#445" />
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.topButton, styles.notificationBtn]}
              onPress={handleNotifications}
              activeOpacity={0.7}
            >
              <Ionicons name="notifications-outline" size={22} color="#445" />
              <View style={styles.notificationBadge}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* -------- STATISTIC BOXES -------- */}
        <View style={styles.statsRow}>
          {/* Trees */}
          <TouchableOpacity 
            style={styles.statCard} 
            activeOpacity={0.8}
            onPress={handleTreesCard}
          >
            <LinearGradient
              colors={["#ffffff", "#f7fdf9"]}
              style={styles.statCardGradient}
            >
              <View style={styles.statHeader}>
                <View style={styles.iconCircle}>
                  <Ionicons name="leaf" size={20} color="#2d8659" />
                </View>
                <Ionicons name="trending-up" size={18} color="#2d8659" />
              </View>
              <Text style={styles.statLabel}>Trees Planted</Text>
              <View style={styles.statValueRow}>
                <Text style={styles.statValue}>11,234</Text>
                <View style={styles.statBadge}>
                  <Text style={styles.statBadgeText}>+12%</Text>
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Total CO2 */}
          <TouchableOpacity 
            style={styles.statCard} 
            activeOpacity={0.8}
            onPress={handleCO2Card}
          >
            <LinearGradient
              colors={["#2d8659", "#1a5c3a"]}
              style={styles.statCardGradient}
            >
              <View style={styles.statHeader}>
                <View style={styles.iconCircleDark}>
                  <Ionicons name="cloud" size={20} color="#2d8659" />
                </View>
                <Ionicons name="analytics" size={18} color="rgba(255,255,255,0.7)" />
              </View>
              <Text style={styles.statLabelDark}>Total CO2</Text>
              <View style={styles.statValueRow}>
                <Text style={styles.statValueDark}>0.04</Text>
                <Text style={styles.statUnitDark}>mg/m³</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* -------- TITLE & PERIOD SWITCH -------- */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>CO2 Risk Statistic</Text>
          <TouchableOpacity 
            style={styles.seeAllBtn}
            onPress={handleSeeAll}
            activeOpacity={0.7}
          >
            <Text style={styles.seeAllText}>See all</Text>
            <Ionicons name="chevron-forward" size={16} color="#2d8659" />
          </TouchableOpacity>
        </View>

        {/* -------- PERIOD SWITCH -------- */}
        <View style={styles.periodSwitch}>
          {[
            { key: "D", label: "Day" },
            { key: "W", label: "Week" },
            { key: "M", label: "Month" },
            { key: "Y", label: "Year" },
          ].map((t, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.periodButton, t.key === "D" && styles.periodActive]}
              activeOpacity={0.7}
              onPress={() => handlePeriodChange(t.label)}
            >
              <Text
                style={[
                  styles.periodText,
                  t.key === "D" && styles.periodTextActive,
                ]}
              >
                {t.key}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* -------- CIRCLE GAUGE -------- */}
        <View style={styles.gaugeWrapper}>
          <View style={styles.gaugeOuter}>
            <LinearGradient
              colors={["#e8f7ee", "#cfe9d5", "#b8dfc5"]}
              style={styles.gaugeRing}
            >
              <View style={styles.gaugeCircle}>
                <View style={styles.gaugeIconContainer}>
                  <Ionicons name="cloud" size={28} color="#2d8659" />
                </View>
                <Text style={styles.gaugeLabel}>Today's CO2 level</Text>
                <Text style={styles.gaugeValue}>0.0409</Text>
                <Text style={styles.gaugeUnit}>mg/m³</Text>

                {/* Mini stats */}
                <View style={styles.miniStatsRow}>
                  <View style={styles.miniStat}>
                    <Ionicons name="arrow-down" size={12} color="#2d8659" />
                    <Text style={styles.miniStatText}>-2.3%</Text>
                  </View>
                  <View style={styles.miniStatDivider} />
                  <View style={styles.miniStat}>
                    <Ionicons name="time-outline" size={12} color="#666" />
                    <Text style={styles.miniStatText}>2h ago</Text>
                  </View>
                </View>
              </View>
            </LinearGradient>
          </View>
        </View>

        {/* -------- RISK INFO -------- */}
        <View style={styles.riskCard}>
          <View style={styles.riskIconContainer}>
            <Ionicons name="shield-checkmark" size={24} color="#2d8659" />
          </View>
          <View style={styles.riskContent}>
            <Text style={styles.riskText}>Risk Assessment</Text>
            <Text style={styles.riskDescription}>
              Current air quality is within safe parameters
            </Text>
          </View>
          <View style={styles.riskBadge}>
            <Text style={styles.riskLow}>Low</Text>
          </View>
        </View>

        {/* -------- GREEN STRIDE SECTION -------- */}
        <View style={styles.greenStrideSection}>
          {/* Header */}
          <View style={styles.greenStrideHeader}>
            <View>
              <Text style={styles.greenStrideTitle}>Green Stride</Text>
              <Text style={styles.greenStrideSubtitle}>Track your impact</Text>
            </View>
            <TouchableOpacity 
              style={styles.dateContainer}
              onPress={handleDatePicker}
              activeOpacity={0.7}
            >
              <Ionicons name="calendar-outline" size={16} color="#2d8659" />
              <Text style={styles.dateText}>June 20</Text>
              <Ionicons name="chevron-down" size={14} color="#666" />
            </TouchableOpacity>
          </View>

          {/* Stats and Visualization */}
          <View style={styles.visualizationContainer}>
            {/* Left side - Planted stats and circular visualization */}
            <View style={styles.leftSection}>
              <View style={styles.plantedBadge}>
                <Text style={styles.plantedLabel}>Planted</Text>
                <Text style={styles.plantedPercent}>34%</Text>
              </View>

              {/* Circular tree visualization */}
              <View style={styles.circleVisualization}>
                {renderTreeIcons()}
                {/* Center circle */}
                <View style={styles.centerCircle}>
                  <LinearGradient
                    colors={["#2d8659", "#1a5c3a"]}
                    style={styles.centerGradient}
                  >
                    <Ionicons name="leaf" size={16} color="#fff" />
                  </LinearGradient>
                </View>
              </View>

              {/* Progress indicators */}
              <View style={styles.progressIndicators}>
                <View style={styles.progressItem}>
                  <View style={[styles.progressDotSmall, { backgroundColor: "#1a3d1f" }]} />
                  <Text style={styles.progressLabelSmall}>Mature</Text>
                </View>
                <View style={styles.progressItem}>
                  <View style={[styles.progressDotSmall, { backgroundColor: "#5bc986" }]} />
                  <Text style={styles.progressLabelSmall}>Growing</Text>
                </View>
                <View style={styles.progressItem}>
                  <View style={[styles.progressDotSmall, { backgroundColor: "#d0d0d0" }]} />
                  <Text style={styles.progressLabelSmall}>Planned</Text>
                </View>
              </View>
            </View>

            {/* Right side - 3D mode toggle and image */}
            <View style={styles.rightSection}>
              <TouchableOpacity 
                style={styles.switchButton} 
                activeOpacity={0.8}
                onPress={handle3DMode}
              >
                <View style={styles.switchIcon}>
                  <Ionicons name="cube-outline" size={16} color="#2d8659" />
                </View>
                <Text style={styles.switchText}>3D View</Text>
                <Ionicons name="arrow-forward" size={14} color="#2d8659" />
              </TouchableOpacity>

              <View style={styles.threeDPreview}>
                <Image
                  source={{
                    uri: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop",
                  }}
                  style={styles.threeDImage}
                />
                <LinearGradient
                  colors={["transparent", "rgba(0,0,0,0.4)"]}
                  style={styles.imageOverlay}
                />
                <View style={styles.treeOverlay}>
                  <View style={styles.treeBadge}>
                    <Ionicons name="location" size={16} color="#fff" />
                    <Text style={styles.treeCount}>1,234</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          {/* Divider */}
          <View style={styles.sectionDivider} />

          {/* Performance Section */}
          <View style={styles.performanceSection}>
            <View style={styles.performanceHeader}>
              <View style={styles.performanceTitleContainer}>
                <Text style={styles.performanceTitle}>Your Performance</Text>
                <Text style={styles.performanceSubtitle}>
                  Investment health & growth metrics
                </Text>
              </View>
              <TouchableOpacity 
                style={styles.infoButton}
                onPress={handleInfo}
                activeOpacity={0.7}
              >
                <Ionicons name="information-circle-outline" size={22} color="#666" />
              </TouchableOpacity>
            </View>

            {/* Chart */}
            <View style={styles.chartContainer}>
              {/* Y-axis labels */}
              <View style={styles.yAxis}>
                <Text style={styles.yAxisLabel}>100%</Text>
                <Text style={styles.yAxisLabel}>50%</Text>
                <Text style={styles.yAxisLabel}>0%</Text>
              </View>

              {/* Chart area */}
              <View style={styles.chartArea}>
                <View style={styles.chartLines}>
                  {/* Grid lines */}
                  <View style={[styles.gridLine, { top: 0 }]} />
                  <View style={[styles.gridLine, { top: "50%" }]} />
                  <View style={[styles.gridLine, { top: "100%" }]} />

                  {/* Green area */}
                  <LinearGradient
                    colors={["rgba(91, 201, 134, 0.4)", "rgba(91, 201, 134, 0.05)"]}
                    style={styles.greenArea}
                  />

                  {/* Gray area */}
                  <View style={styles.grayArea} />

                  {/* Data points */}
                  <View style={[styles.dataPoint, styles.greenPoint]} />
                  <View style={[styles.dataPoint, styles.blackPoint]} />
                </View>
              </View>
            </View>

            {/* Legend */}
            <View style={styles.legend}>
              <View style={styles.legendItem}>
                <LinearGradient
                  colors={["#5bc986", "#2d8659"]}
                  style={styles.legendDot}
                />
                <Text style={styles.legendText}>Trees Growth</Text>
                <Text style={styles.legendValue}>+24%</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDotSolid, { backgroundColor: "#333" }]} />
                <Text style={styles.legendText}>Air Quality</Text>
                <Text style={styles.legendValue}>+18%</Text>
              </View>
            </View>
          </View>
        </View>

        {/* -------- QUICK ACTIONS -------- */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.quickActionsTitle}>Quick Actions</Text>
          <View style={styles.quickActionsRow}>
            {quickActions.map((action, index) => (
              <TouchableOpacity 
                key={index} 
                style={styles.quickActionBtn} 
                activeOpacity={0.7}
                onPress={action.onPress}
              >
                <View style={[styles.quickActionIcon, { backgroundColor: `${action.color}15` }]}>
                  <Ionicons name={action.icon} size={22} color={action.color} />
                </View>
                <Text style={styles.quickActionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

// Helper function to render tree icons in circular pattern
function renderTreeIcons() {
  const trees = [];
  const radius = 50;
  const centerX = 60;
  const centerY = 60;
  const totalTrees = 28;

  for (let i = 0; i < totalTrees; i++) {
    const angle = (i / totalTrees) * 2 * Math.PI - Math.PI / 2;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);

    let color = "#e0e0e0";
    if (i < 10) {
      color = "#1a3d1f";
    } else if (i < 19) {
      color = "#5bc986";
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
        <View style={[styles.treeTriangle, { borderBottomColor: color }]} />
      </View>
    );
  }

  return trees;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8faf8",
  },
  backgroundGradient: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: 300,
  },
  scrollContent: {
    paddingBottom: 100,
    paddingHorizontal: 20,
  },

  /* ---------- HEADER ---------- */
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 60,
    alignItems: "flex-start",
    marginBottom: 25,
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 10,
  },
  avatarContainer: {
    position: "relative",
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: "#fff",
  },
  onlineIndicator: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#2d8659",
    borderWidth: 2,
    borderColor: "#fff",
  },
  profileInfo: {
    marginLeft: 14,
    flex: 1,
  },
  greeting: {
    fontSize: 13,
    color: "#666",
    marginBottom: 2,
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 8,
  },

  /* ===== FIXED PROGRESS STYLES ===== */
  progressWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },
  progressBarContainer: {
    position: "relative",
    width: 80,
    height: 20,
    justifyContent: "center",
  },
  progressTrack: {
    width: "100%",
    height: 5,
    backgroundColor: "#e0e8e0",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 10,
  },
  progressDot: {
    position: "absolute",
    top: 4,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#2d8659",
    borderWidth: 2,
    borderColor: "#fff",
    shadowColor: "#2d8659",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
  },
  levelBadge: {
    backgroundColor: "#e8f7ee",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 10,
  },
  levelText: {
    fontSize: 11,
    color: "#2d8659",
    fontWeight: "700",
  },
  /* ===== END FIXED PROGRESS STYLES ===== */

  headerActions: {
    flexDirection: "row",
    gap: 10,
  },
  topButton: {
    width: 42,
    height: 42,
    backgroundColor: "#fff",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  notificationBtn: {
    position: "relative",
  },
  notificationBadge: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#ff4757",
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    fontSize: 10,
    color: "#fff",
    fontWeight: "700",
  },

  /* ---------- STAT CARDS ---------- */
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 14,
  },
  statCard: {
    flex: 1,
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },
  statCardGradient: {
    padding: 16,
    minHeight: 130,
  },
  statHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#e8f7ee",
    justifyContent: "center",
    alignItems: "center",
  },
  iconCircleDark: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  statLabel: {
    fontSize: 13,
    color: "#666",
    marginBottom: 6,
  },
  statValueRow: {
    flexDirection: "row",
    alignItems: "baseline",
    flexWrap: "wrap",
  },
  statValue: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1a1a1a",
  },
  statBadge: {
    marginLeft: 8,
    backgroundColor: "#e8f7ee",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  statBadgeText: {
    fontSize: 11,
    color: "#2d8659",
    fontWeight: "600",
  },
  statLabelDark: {
    fontSize: 13,
    color: "rgba(255,255,255,0.7)",
    marginBottom: 29,
  },
  statValueDark: {
    fontSize: 24,
    fontWeight: "800",
    color: "#fff",
  },
  statUnitDark: {
    fontSize: 14,
    color: "rgba(255,255,255,0.6)",
    marginLeft: 4,
  },

  /* ---------- SECTION HEADER ---------- */
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 28,
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
  },
  seeAllBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  seeAllText: {
    fontSize: 13,
    color: "#2d8659",
    fontWeight: "600",
  },

  /* ---------- TIMELINE SWITCH ---------- */
  periodSwitch: {
    flexDirection: "row",
    marginTop: 14,
    gap: 8,
  },
  periodButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  periodActive: {
    backgroundColor: "#1a1a1a",
    shadowColor: "#1a1a1a",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  periodText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "600",
  },
  periodTextActive: {
    color: "#fff",
  },

  /* ---------- GAUGE ---------- */
  gaugeWrapper: {
    alignItems: "center",
    marginVertical: 30,
    position: "relative",
  },
  gaugeOuter: {
    padding: 8,
  },
  gaugeRing: {
    width: 220,
    height: 220,
    borderRadius: 110,
    padding: 12,
    shadowColor: "#2d8659",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  gaugeCircle: {
    flex: 1,
    borderRadius: 100,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  gaugeIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#e8f7ee",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
  },
  gaugeLabel: {
    fontSize: 11,
    color: "#888",
    marginTop: 4,
  },
  gaugeValue: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1a1a1a",
    marginTop: 2,
  },
  gaugeUnit: {
    fontSize: 13,
    color: "#666",
    marginTop: 2,
  },
  miniStatsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  miniStat: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
  },
  miniStatText: {
    fontSize: 10,
    color: "#666",
    marginLeft: 4,
    fontWeight: "500",
  },
  miniStatDivider: {
    width: 1,
    height: 12,
    backgroundColor: "#e0e0e0",
  },

  /* ---------- RISK ---------- */
  riskCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  riskIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#e8f7ee",
    justifyContent: "center",
    alignItems: "center",
  },
  riskContent: {
    flex: 1,
    marginLeft: 14,
  },
  riskText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1a1a1a",
  },
  riskDescription: {
    fontSize: 12,
    color: "#888",
    marginTop: 2,
  },
  riskBadge: {
    backgroundColor: "#e8f7ee",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  riskLow: {
    color: "#2d8659",
    fontWeight: "700",
    fontSize: 13,
  },

  /* ---------- GREEN STRIDE SECTION ---------- */
  greenStrideSection: {
    backgroundColor: "#fff",
    marginTop: 24,
    borderRadius: 24,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 6,
  },
  greenStrideHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  greenStrideTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1a1a1a",
  },
  greenStrideSubtitle: {
    fontSize: 13,
    color: "#888",
    marginTop: 4,
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f7f5",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    gap: 6,
  },
  dateText: {
    fontSize: 13,
    color: "#444",
    fontWeight: "500",
  },

  /* Visualization Container */
  visualizationContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  leftSection: {
    flex: 1,
    alignItems: "center",
  },
  plantedBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f7f5",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 12,
    gap: 8,
  },
  plantedLabel: {
    fontSize: 13,
    color: "#666",
  },
  plantedPercent: {
    fontSize: 16,
    color: "#2d8659",
    fontWeight: "700",
  },

  /* Circular Visualization */
  circleVisualization: {
    width: 130,
    height: 130,
    position: "relative",
  },
  treeIcon: {
    position: "absolute",
    width: 10,
    height: 10,
    marginLeft: -5,
    marginTop: -5,
  },
  treeTriangle: {
    width: 0,
    height: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderBottomWidth: 10,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
  },
  centerCircle: {
    position: "absolute",
    width: 32,
    height: 32,
    borderRadius: 16,
    top: 49,
    left: 49,
    overflow: "hidden",
    shadowColor: "#2d8659",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  centerGradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  progressIndicators: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginTop: 12,
    flexWrap: "wrap",
  },
  progressItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  progressDotSmall: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  progressLabelSmall: {
    fontSize: 9,
    color: "#888",
  },

  /* Right Section - 3D Mode */
  rightSection: {
    flex: 1,
    marginLeft: 14,
  },
  switchButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f5f7f5",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    marginBottom: 12,
    gap: 6,
  },
  switchIcon: {
    width: 24,
    height: 24,
    borderRadius: 8,
    backgroundColor: "#e8f7ee",
    justifyContent: "center",
    alignItems: "center",
  },
  switchText: {
    flex: 1,
    fontSize: 12,
    color: "#333",
    fontWeight: "600",
  },
  threeDPreview: {
    width: "100%",
    height: 120,
    borderRadius: 14,
    overflow: "hidden",
    position: "relative",
  },
  threeDImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  imageOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 50,
  },
  treeOverlay: {
    position: "absolute",
    bottom: 10,
    left: 10,
  },
  treeBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 16,
    gap: 4,
  },
  treeCount: {
    fontSize: 12,
    color: "#fff",
    fontWeight: "600",
  },

  /* Section Divider */
  sectionDivider: {
    height: 1,
    backgroundColor: "#f0f0f0",
    marginVertical: 18,
  },

  /* Performance Section */
  performanceSection: {
    marginTop: 4,
  },
  performanceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 18,
  },
  performanceTitleContainer: {
    flex: 1,
  },
  performanceTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
  },
  performanceSubtitle: {
    fontSize: 12,
    color: "#888",
    marginTop: 4,
  },
  infoButton: {
    padding: 6,
  },

  /* Chart */
  chartContainer: {
    flexDirection: "row",
    height: 130,
    marginBottom: 18,
  },
  yAxis: {
    width: 35,
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingRight: 8,
    paddingVertical: 4,
  },
  yAxisLabel: {
    fontSize: 10,
    color: "#bbb",
  },
  chartArea: {
    flex: 1,
    position: "relative",
  },
  chartLines: {
    flex: 1,
    position: "relative",
    backgroundColor: "#fafafa",
    borderRadius: 12,
    overflow: "hidden",
  },
  gridLine: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: "#f0f0f0",
  },
  greenArea: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "70%",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 60,
  },
  grayArea: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "40%",
    backgroundColor: "rgba(100,100,100,0.08)",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 40,
  },
  dataPoint: {
    position: "absolute",
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 3,
    borderColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  greenPoint: {
    backgroundColor: "#5bc986",
    right: "15%",
    top: "25%",
  },
  blackPoint: {
    backgroundColor: "#333",
    right: "15%",
    top: "55%",
  },

  /* Legend */
  legend: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#f8f9f8",
    padding: 14,
    borderRadius: 12,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendDotSolid: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: 11,
    color: "#666",
  },
  legendValue: {
    fontSize: 11,
    color: "#2d8659",
    fontWeight: "700",
  },

  /* ---------- QUICK ACTIONS ---------- */
  quickActionsSection: {
    marginTop: 24,
    marginBottom: 20,
  },
  quickActionsTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 16,
  },
  quickActionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  quickActionBtn: {
    alignItems: "center",
    flex: 1,
  },
  quickActionIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  quickActionLabel: {
    fontSize: 12,
    color: "#666",
    fontWeight: "500",
  },
});