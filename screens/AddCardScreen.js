import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TextInput,
  TouchableOpacity, Alert, ScrollView, StatusBar, KeyboardAvoidingView, Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFlashcards } from '../context/FlashcardContext';

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const DIFF_COLORS = {
  Easy:   { bg: '#ECFDF5', text: '#059669' },
  Medium: { bg: '#FEF9E7', text: '#B45309' },
  Hard:   { bg: '#FEF2F2', text: '#DC2626' },
};

export default function AddCardScreen({ navigation }) {
  const { addCard } = useFlashcards();
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');

  const handleAdd = () => {
    if (!question.trim() || !answer.trim()) {
      Alert.alert('Missing Fields', 'Please fill in both the question and answer.');
      return;
    }
    addCard({ question: question.trim(), answer: answer.trim(), difficulty, deck: 'Biology 101' });
    Alert.alert('Card Added!', 'Your new flashcard has been added.', [
      { text: 'Add Another', onPress: () => { setQuestion(''); setAnswer(''); setDifficulty('Medium'); } },
      { text: 'Go Back', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#7C3AED" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={20} color="#C4B5FD" />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>New Card</Text>
          <View style={{ width: 60 }} />
        </View>

        <ScrollView style={styles.body} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">

          {/* Preview Card */}
          <View style={styles.previewCard}>
            <Text style={styles.previewLabel}>Preview</Text>
            <Text style={styles.previewQ}>{question || 'Your question will appear here...'}</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <Text style={styles.inputLabel}>Question *</Text>
            <TextInput
              style={[styles.input, { minHeight: 80 }]}
              value={question}
              onChangeText={setQuestion}
              placeholder="Enter your question here..."
              placeholderTextColor="#D1D5DB"
              multiline
              textAlignVertical="top"
            />

            <Text style={styles.inputLabel}>Answer *</Text>
            <TextInput
              style={[styles.input, { minHeight: 100 }]}
              value={answer}
              onChangeText={setAnswer}
              placeholder="Enter the answer here..."
              placeholderTextColor="#D1D5DB"
              multiline
              textAlignVertical="top"
            />

            <Text style={styles.inputLabel}>Difficulty</Text>
            <View style={styles.diffRow}>
              {DIFFICULTIES.map(d => {
                const dc = DIFF_COLORS[d];
                const isSelected = difficulty === d;
                return (
                  <TouchableOpacity
                    key={d}
                    style={[
                      styles.diffOption,
                      isSelected && { backgroundColor: dc.bg, borderColor: dc.text, borderWidth: 1.5 },
                    ]}
                    onPress={() => setDifficulty(d)}
                  >
                    <Text style={[styles.diffOptionText, isSelected && { color: dc.text }]}>{d}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
              <Ionicons name="add-circle-outline" size={20} color="#fff" />
              <Text style={styles.addBtnText}>Add Flashcard</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#7C3AED' },
  header: {
    backgroundColor: '#7C3AED',
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  backText: { color: '#C4B5FD', fontSize: 14, fontWeight: '600' },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },

  body: { flex: 1, backgroundColor: '#F5F0FF' },

  previewCard: {
    backgroundColor: '#7C3AED', margin: 16, marginBottom: 0,
    borderRadius: 20, padding: 24, minHeight: 100,
    alignItems: 'center', justifyContent: 'center',
  },
  previewLabel: {
    color: '#C4B5FD', fontSize: 10, fontWeight: '800',
    textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10,
  },
  previewQ: {
    color: '#fff', fontSize: 16, fontWeight: '700',
    textAlign: 'center', lineHeight: 24,
  },

  form: { padding: 16 },
  inputLabel: {
    fontSize: 12, fontWeight: '800', color: '#7C3AED',
    textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff', borderRadius: 14, borderWidth: 0.5,
    borderColor: '#E5E7EB', padding: 14, fontSize: 15, color: '#111827',
    marginBottom: 20,
  },
  diffRow: { flexDirection: 'row', gap: 10, marginBottom: 28 },
  diffOption: {
    flex: 1, paddingVertical: 12, borderRadius: 12,
    borderWidth: 0.5, borderColor: '#E5E7EB',
    alignItems: 'center', backgroundColor: '#fff',
  },
  diffOptionText: { fontSize: 13, fontWeight: '700', color: '#9CA3AF' },

  addBtn: {
    backgroundColor: '#7C3AED', borderRadius: 16, paddingVertical: 17,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, marginBottom: 12,
  },
  addBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  cancelBtn: {
    backgroundColor: '#F3F0FF', borderRadius: 16, paddingVertical: 15,
    alignItems: 'center',
  },
  cancelBtnText: { color: '#7C3AED', fontSize: 15, fontWeight: '700' },
});
