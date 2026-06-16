import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { useFlashcards } from "../context/FlashcardContext";

const DIFFICULTY_COLORS = {
  Easy: { bg: "#ECFDF5", text: "#059669" },
  Medium: { bg: "#FEF9E7", text: "#B45309" },
  Hard: { bg: "#FEF2F2", text: "#DC2626" },
};

export default function HomeScreen({ navigation }) {
  const { cards, resetSession } = useFlashcards();

  const startQuiz = () => {
    resetSession();
    navigation.navigate("Quiz");
  };

  const renderCard = ({ item, index }) => {
    const dc = DIFFICULTY_COLORS[item.difficulty] || DIFFICULTY_COLORS.Medium;
    return (
      <View style={styles.card}>
        <View style={styles.cardTop}>
          <Text style={styles.cardIndex}># {index + 1}</Text>
          <View style={[styles.diffBadge, { backgroundColor: dc.bg }]}>
            <Text style={[styles.diffText, { color: dc.text }]}>
              {item.difficulty}
            </Text>
          </View>
        </View>
        <Text style={styles.cardQuestion}>{item.question}</Text>
        <Text style={styles.cardHint} numberOfLines={2}>
          {item.answer}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#7C3AED" />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Biology 101</Text>
          <Text style={styles.headerSub}>
            {cards.length} flashcards · Chapter 3
          </Text>
        </View>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate("AddCard")}
        >
          <Text style={styles.addBtnText}>+ Add Card</Text>
        </TouchableOpacity>
      </View>

      {/* Start Quiz Banner */}
      <TouchableOpacity
        style={styles.startBanner}
        onPress={startQuiz}
        activeOpacity={0.85}
      >
        <View>
          <Text style={styles.startTitle}>Start Quiz Session</Text>
          <Text style={styles.startSub}>
            Test yourself on all {cards.length} cards
          </Text>
        </View>
        <View style={styles.startIconWrap}>
          <Text style={styles.playIcon}>▶</Text>
        </View>
      </TouchableOpacity>

      {/* Cards List */}
      <FlatList
        data={cards}
        keyExtractor={(item) => item.id}
        renderItem={renderCard}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={<Text style={styles.listHeader}>All Cards</Text>}
      />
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
  addBtn: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  addBtnText: { color: "#fff", fontSize: 13, fontWeight: "700" },
  startBanner: {
    backgroundColor: "#F5F0FF",
    marginHorizontal: 16,
    marginTop: -12,
    borderRadius: 18,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#7C3AED",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  startTitle: { fontSize: 16, fontWeight: "700", color: "#1E1B4B" },
  startSub: { fontSize: 13, color: "#7C3AED", fontWeight: "600", marginTop: 2 },
  startIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#EDE9FE",
    alignItems: "center",
    justifyContent: "center",
  },
  playIcon: { fontSize: 18, color: "#7C3AED" },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    backgroundColor: "#F5F0FF",
  },
  listHeader: {
    fontSize: 13,
    fontWeight: "800",
    color: "#7C3AED",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: 20,
    marginBottom: 12,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    borderWidth: 0.5,
    borderColor: "#E5E7EB",
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  cardIndex: { fontSize: 12, color: "#A78BFA", fontWeight: "700" },
  diffBadge: { borderRadius: 99, paddingHorizontal: 10, paddingVertical: 3 },
  diffText: { fontSize: 11, fontWeight: "800" },
  cardQuestion: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1E1B4B",
    marginBottom: 6,
  },
  cardHint: { fontSize: 13, color: "#9CA3AF", lineHeight: 18 },
});
