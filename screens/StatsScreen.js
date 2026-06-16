import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFlashcards } from "../context/FlashcardContext";

export default function StatsScreen({ navigation }) {
  const { cards, sessionStats, resetSession } = useFlashcards();
  const { correct, incorrect } = sessionStats;
  const total = correct + incorrect;
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

  const needsReview = cards.filter((c) => c.difficulty === "Hard");

  const startNewSession = () => {
    resetSession();
    navigation.navigate("Quiz");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#7C3AED" />

      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>My Progress</Text>
          <Text style={styles.headerSub}>Biology 101 · This Session</Text>
        </View>
        <View style={styles.headerIcon}>
          {/* <Ionicons name="trophy" size={22} color="#F5C518" /> */}
          <Text style={styles.headerIconText}>🏆</Text>
        </View>
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        {/* Accuracy Ring Placeholder */}
        <View style={styles.accuracyCard}>
          <View style={styles.accuracyCircle}>
            <Text style={styles.accuracyNum}>{accuracy}%</Text>
            <Text style={styles.accuracyLabel}>Accuracy</Text>
          </View>
          <View style={styles.accuracyStats}>
            <View style={styles.accStatItem}>
              <View style={[styles.accDot, { backgroundColor: "#059669" }]} />
              <View>
                <Text style={styles.accNum}>{correct}</Text>
                <Text style={styles.accLbl}>Correct</Text>
              </View>
            </View>
            <View style={styles.accStatItem}>
              <View style={[styles.accDot, { backgroundColor: "#DC2626" }]} />
              <View>
                <Text style={styles.accNum}>{incorrect}</Text>
                <Text style={styles.accLbl}>Incorrect</Text>
              </View>
            </View>
            <View style={styles.accStatItem}>
              <View style={[styles.accDot, { backgroundColor: "#7C3AED" }]} />
              <View>
                <Text style={styles.accNum}>{total}</Text>
                <Text style={styles.accLbl}>Total</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {[
            {
              label: "Correct",
              value: correct,
              color: "#059669",
              bg: "#ECFDF5",
              icon: "checkmark-circle",
            },
            {
              label: "Incorrect",
              value: incorrect,
              color: "#DC2626",
              bg: "#FEF2F2",
              icon: "close-circle",
            },
            {
              label: "Total Cards",
              value: cards.length,
              color: "#7C3AED",
              bg: "#F3F0FF",
              icon: "albums",
            },
            {
              label: "Accuracy",
              value: `${accuracy}%`,
              color: "#D97706",
              bg: "#FEF9E7",
              icon: "analytics",
            },
          ].map((s, i) => (
            <View key={i} style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: s.bg }]}>
                {/* <Ionicons name={s.icon} size={20} color={s.color} /> */}
                <Text style={{ color: s.color, fontSize: 18 }}>
                  {s.icon === "checkmark-circle"
                    ? "✅"
                    : s.icon === "close-circle"
                      ? "❌"
                      : s.icon === "albums"
                        ? "📚"
                        : "📊"}
                </Text>
              </View>
              <Text style={[styles.statNum, { color: s.color }]}>
                {s.value}
              </Text>
              <Text style={styles.statLbl}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Needs Review */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Needs Review</Text>
          <View style={styles.sectionDivider} />
        </View>

        {needsReview.length === 0 ? (
          <View style={styles.emptyReview}>
            {/* <Ionicons name="checkmark-done-circle" size={32} color="#059669" /> */}
            <Text style={styles.emptyReviewText}>
              All caught up! Great work.
            </Text>
          </View>
        ) : (
          needsReview.map((card) => (
            <View key={card.id} style={styles.reviewCard}>
              <View style={{ flex: 1 }}>
                <Text style={styles.reviewQ}>{card.question}</Text>
                <Text style={styles.reviewSub}>Marked as Hard</Text>
              </View>
              <TouchableOpacity style={styles.reviewBadge}>
                <Text style={styles.reviewBadgeText}>Review</Text>
              </TouchableOpacity>
            </View>
          ))
        )}

        {/* New Session Button */}
        <TouchableOpacity
          style={styles.newSessionBtn}
          onPress={startNewSession}
        >
          {/* <Ionicons name="refresh" size={18} color="#fff" /> */}
          <Text style={styles.newSessionText}>Start New Session</Text>
        </TouchableOpacity>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#7C3AED" },
  header: {
    backgroundColor: "#7C3AED",
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerTitle: { color: "#fff", fontSize: 22, fontWeight: "700" },
  headerSub: {
    color: "#C4B5FD",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 2,
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  body: { flex: 1, backgroundColor: "#F5F0FF", paddingHorizontal: 16 },

  accuracyCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
    marginBottom: 14,
    borderWidth: 0.5,
    borderColor: "#E5E7EB",
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  accuracyCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 6,
    borderColor: "#7C3AED",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F3F0FF",
  },
  accuracyNum: { fontSize: 22, fontWeight: "800", color: "#7C3AED" },
  accuracyLabel: { fontSize: 11, color: "#A78BFA", fontWeight: "700" },
  accuracyStats: { flex: 1, gap: 12 },
  accStatItem: { flexDirection: "row", alignItems: "center", gap: 10 },
  accDot: { width: 10, height: 10, borderRadius: 5 },
  accNum: { fontSize: 18, fontWeight: "700", color: "#111827" },
  accLbl: { fontSize: 12, color: "#9CA3AF", fontWeight: "600" },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 16,
  },
  statCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    width: "47.5%",
    borderWidth: 0.5,
    borderColor: "#E5E7EB",
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  statNum: { fontSize: 22, fontWeight: "700" },
  statLbl: { fontSize: 12, color: "#9CA3AF", fontWeight: "600", marginTop: 2 },

  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#7C3AED",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  sectionDivider: { flex: 1, height: 0.5, backgroundColor: "#DDD6FE" },

  reviewCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    borderWidth: 0.5,
    borderColor: "#FECACA",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 10,
  },
  reviewQ: { fontSize: 14, fontWeight: "700", color: "#1E1B4B" },
  reviewSub: {
    fontSize: 12,
    color: "#9CA3AF",
    fontWeight: "600",
    marginTop: 2,
  },
  reviewBadge: {
    backgroundColor: "#FEF2F2",
    borderRadius: 99,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  reviewBadgeText: { color: "#DC2626", fontSize: 12, fontWeight: "700" },

  emptyReview: {
    alignItems: "center",
    paddingVertical: 24,
    gap: 8,
    backgroundColor: "#fff",
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 0.5,
    borderColor: "#A7F3D0",
  },
  emptyReviewText: { fontSize: 14, color: "#059669", fontWeight: "600" },

  newSessionBtn: {
    backgroundColor: "#7C3AED",
    borderRadius: 16,
    paddingVertical: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 4,
  },
  newSessionText: { color: "#fff", fontSize: 15, fontWeight: "800" },
});
