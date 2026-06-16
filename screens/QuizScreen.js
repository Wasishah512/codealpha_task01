import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, SafeAreaView,
  Animated, Dimensions, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFlashcards } from '../context/FlashcardContext';

const { width } = Dimensions.get('window');

const DIFFICULTY_COLORS = {
  Easy:   { bg: '#ECFDF5', text: '#059669' },
  Medium: { bg: '#FEF9E7', text: '#B45309' },
  Hard:   { bg: '#FEF2F2', text: '#DC2626' },
};

export default function QuizScreen({ navigation }) {
  const { cards, markCorrect, markIncorrect, sessionStats } = useFlashcards();
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const flipAnim = useRef(new Animated.Value(0)).current;

  const card = cards[index];
  const total = cards.length;
  const progress = (index + 1) / total;

  // Flip animation
  const flipCard = () => {
    if (isFlipped) {
      Animated.spring(flipAnim, { toValue: 0, useNativeDriver: true }).start();
    } else {
      Animated.spring(flipAnim, { toValue: 1, useNativeDriver: true }).start();
    }
    setIsFlipped(prev => !prev);
  };

  const frontInterpolate = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });
  const backInterpolate = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  const goNext = () => {
    if (index < total - 1) {
      setIndex(i => i + 1);
      setIsFlipped(false);
      flipAnim.setValue(0);
    } else {
      navigation.navigate('Stats');
    }
  };

  const goPrev = () => {
    if (index > 0) {
      setIndex(i => i - 1);
      setIsFlipped(false);
      flipAnim.setValue(0);
    }
  };

  const handleCorrect = () => {
    markCorrect();
    goNext();
  };

  const handleIncorrect = () => {
    markIncorrect();
    goNext();
  };

  if (!card) return null;

  const dc = DIFFICULTY_COLORS[card.difficulty] || DIFFICULTY_COLORS.Medium;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#7C3AED" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={20} color="#C4B5FD" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('AddCard')}>
          <Ionicons name="add" size={16} color="#fff" />
          <Text style={styles.addBtnText}>Add Card</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.headerInfo}>
        <Text style={styles.headerTitle}>Biology 101</Text>
        <Text style={styles.headerSub}>{total} flashcards · Chapter 3</Text>
      </View>

      {/* Body */}
      <View style={styles.body}>
        {/* Progress */}
        <View style={styles.progressRow}>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
          </View>
          <Text style={styles.progressLabel}>{index + 1} / {total}</Text>
        </View>

        {/* Flip Card */}
        <TouchableOpacity onPress={flipCard} activeOpacity={0.95} style={styles.cardContainer}>
          {/* Front */}
          <Animated.View style={[
            styles.card,
            { transform: [{ rotateY: frontInterpolate }], backfaceVisibility: 'hidden' }
          ]}>
            <View style={styles.cardTagRow}>
              <View style={styles.cardTag}>
                <Text style={styles.cardTagText}>Question</Text>
              </View>
              <View style={[styles.diffBadge, { backgroundColor: dc.bg }]}>
                <Text style={[styles.diffText, { color: dc.text }]}>★ {card.difficulty}</Text>
              </View>
            </View>
            <Text style={styles.tapHint}>Tap to flip</Text>
            <Text style={styles.questionText}>{card.question}</Text>
          </Animated.View>

          {/* Back */}
          <Animated.View style={[
            styles.card, styles.cardBack,
            { transform: [{ rotateY: backInterpolate }], backfaceVisibility: 'hidden' }
          ]}>
            <Text style={styles.answerLabel}>Answer</Text>
            <Text style={styles.answerText}>{card.answer}</Text>
          </Animated.View>
        </TouchableOpacity>

        {/* Dots */}
        <View style={styles.dotsRow}>
          {cards.map((_, i) => (
            <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
          ))}
        </View>

        {/* Action Buttons */}
        {isFlipped ? (
          <View style={styles.resultRow}>
            <TouchableOpacity style={[styles.resultBtn, styles.wrongBtn]} onPress={handleIncorrect}>
              <Ionicons name="close" size={18} color="#DC2626" />
              <Text style={styles.wrongText}>Got it Wrong</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.resultBtn, styles.correctBtn]} onPress={handleCorrect}>
              <Ionicons name="checkmark" size={18} color="#059669" />
              <Text style={styles.correctText}>Got it Right</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.showBtn} onPress={flipCard}>
            <Ionicons name="eye-outline" size={18} color="#fff" />
            <Text style={styles.showBtnText}>Show Answer</Text>
          </TouchableOpacity>
        )}

        {/* Prev / Next */}
        <View style={styles.navRow}>
          <TouchableOpacity
            style={[styles.navBtn, index === 0 && styles.navBtnDisabled]}
            onPress={goPrev}
            disabled={index === 0}
          >
            <Ionicons name="arrow-back" size={16} color={index === 0 ? '#DDD6FE' : '#7C3AED'} />
            <Text style={[styles.navBtnText, index === 0 && { color: '#DDD6FE' }]}>Previous</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navBtn} onPress={goNext}>
            <Text style={styles.navBtnText}>{index === total - 1 ? 'Finish' : 'Next'}</Text>
            <Ionicons name="arrow-forward" size={16} color="#7C3AED" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#7C3AED' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 8,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  backText: { color: '#C4B5FD', fontSize: 14, fontWeight: '600' },
  addBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20,
    paddingVertical: 6, paddingHorizontal: 12,
  },
  addBtnText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  headerInfo: { paddingHorizontal: 20, paddingTop: 6, paddingBottom: 24 },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: '700' },
  headerSub: { color: '#C4B5FD', fontSize: 13, fontWeight: '600', marginTop: 2 },

  body: {
    flex: 1, backgroundColor: '#F5F0FF',
    borderTopLeftRadius: 0, paddingHorizontal: 20, paddingTop: 20,
  },

  progressRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 20 },
  progressTrack: { flex: 1, height: 6, backgroundColor: '#DDD6FE', borderRadius: 99, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#7C3AED', borderRadius: 99 },
  progressLabel: { color: '#7C3AED', fontSize: 13, fontWeight: '700' },

  cardContainer: { height: 220, marginBottom: 16 },
  card: {
    position: 'absolute', width: '100%', height: '100%',
    backgroundColor: '#fff', borderRadius: 20, padding: 24,
    borderWidth: 0.5, borderColor: '#E5E7EB',
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#7C3AED', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12, shadowRadius: 8, elevation: 3,
  },
  cardBack: {
    backgroundColor: '#7C3AED',
    borderColor: '#5B21B6',
  },
  cardTagRow: {
    position: 'absolute', top: 14, left: 14, right: 14,
    flexDirection: 'row', justifyContent: 'space-between',
  },
  cardTag: {
    backgroundColor: '#F3F0FF', borderRadius: 99,
    paddingHorizontal: 12, paddingVertical: 4,
  },
  cardTagText: { color: '#7C3AED', fontSize: 11, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 },
  diffBadge: { borderRadius: 99, paddingHorizontal: 10, paddingVertical: 4 },
  diffText: { fontSize: 11, fontWeight: '800' },
  tapHint: { color: '#A78BFA', fontSize: 11, fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 10 },
  questionText: { fontSize: 18, fontWeight: '700', color: '#1E1B4B', textAlign: 'center', lineHeight: 26 },
  answerLabel: { color: '#C4B5FD', fontSize: 11, fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 10 },
  answerText: { fontSize: 16, fontWeight: '600', color: '#fff', textAlign: 'center', lineHeight: 24 },

  dotsRow: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginBottom: 16 },
  dot: { width: 7, height: 7, borderRadius: 99, backgroundColor: '#DDD6FE' },
  dotActive: { width: 20, backgroundColor: '#7C3AED' },

  showBtn: {
    backgroundColor: '#7C3AED', borderRadius: 14, paddingVertical: 16,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, marginBottom: 12,
  },
  showBtnText: { color: '#fff', fontSize: 15, fontWeight: '800' },

  resultRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  resultBtn: {
    flex: 1, borderRadius: 14, paddingVertical: 14,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    borderWidth: 0.5,
  },
  wrongBtn: { backgroundColor: '#FEF2F2', borderColor: '#FECACA' },
  correctBtn: { backgroundColor: '#ECFDF5', borderColor: '#A7F3D0' },
  wrongText: { color: '#DC2626', fontSize: 14, fontWeight: '700' },
  correctText: { color: '#059669', fontSize: 14, fontWeight: '700' },

  navRow: { flexDirection: 'row', gap: 10 },
  navBtn: {
    flex: 1, backgroundColor: '#F3F0FF', borderRadius: 14,
    paddingVertical: 14, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center',
    gap: 6, borderWidth: 0.5, borderColor: '#DDD6FE',
  },
  navBtnDisabled: { opacity: 0.5 },
  navBtnText: { color: '#7C3AED', fontSize: 14, fontWeight: '700' },
});
