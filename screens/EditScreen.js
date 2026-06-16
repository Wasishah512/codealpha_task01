import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, FlatList,
  TouchableOpacity, Alert, Modal, TextInput, StatusBar, ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFlashcards } from '../context/FlashcardContext';

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const DIFF_COLORS = {
  Easy:   { bg: '#ECFDF5', text: '#059669' },
  Medium: { bg: '#FEF9E7', text: '#B45309' },
  Hard:   { bg: '#FEF2F2', text: '#DC2626' },
};

export default function EditScreen({ navigation }) {
  const { cards, updateCard, deleteCard } = useFlashcards();
  const [editingCard, setEditingCard] = useState(null);
  const [editQ, setEditQ] = useState('');
  const [editA, setEditA] = useState('');
  const [editDiff, setEditDiff] = useState('Medium');

  const openEdit = (card) => {
    setEditingCard(card);
    setEditQ(card.question);
    setEditA(card.answer);
    setEditDiff(card.difficulty);
  };

  const saveEdit = () => {
    if (!editQ.trim() || !editA.trim()) {
      Alert.alert('Error', 'Please fill in both question and answer.');
      return;
    }
    updateCard(editingCard.id, { question: editQ.trim(), answer: editA.trim(), difficulty: editDiff });
    setEditingCard(null);
  };

  const confirmDelete = (id) => {
    Alert.alert(
      'Delete Card',
      'Are you sure you want to delete this flashcard?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteCard(id) },
      ]
    );
  };

  const renderCard = ({ item, index }) => {
    const dc = DIFF_COLORS[item.difficulty] || DIFF_COLORS.Medium;
    return (
      <View style={styles.card}>
        <View style={styles.cardTop}>
          <Text style={styles.cardNum}>#{index + 1}</Text>
          <View style={[styles.diffBadge, { backgroundColor: dc.bg }]}>
            <Text style={[styles.diffText, { color: dc.text }]}>{item.difficulty}</Text>
          </View>
        </View>
        <Text style={styles.cardQ} numberOfLines={2}>{item.question}</Text>
        <Text style={styles.cardA} numberOfLines={2}>{item.answer}</Text>
        <View style={styles.cardActions}>
          <TouchableOpacity style={styles.editBtn} onPress={() => openEdit(item)}>
            
            <Text style={styles.editBtnText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.deleteBtn} onPress={() => confirmDelete(item.id)}>
            
            <Text style={styles.deleteBtnText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#7C3AED" />

      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Edit Cards</Text>
          <Text style={styles.headerSub}>{cards.length} cards total</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('AddCard')}>
          <Ionicons name="add" size={18} color="#fff" />
          <Text style={styles.addBtnText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={cards}
        keyExtractor={item => item.id}
        renderItem={renderCard}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />

      {/* Edit Modal */}
      <Modal visible={!!editingCard} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Edit Card</Text>

            <Text style={styles.inputLabel}>Question</Text>
            <TextInput
              style={styles.input}
              value={editQ}
              onChangeText={setEditQ}
              placeholder="Enter question..."
              placeholderTextColor="#D1D5DB"
              multiline
            />

            <Text style={styles.inputLabel}>Answer</Text>
            <TextInput
              style={[styles.input, { minHeight: 80 }]}
              value={editA}
              onChangeText={setEditA}
              placeholder="Enter answer..."
              placeholderTextColor="#D1D5DB"
              multiline
            />

            <Text style={styles.inputLabel}>Difficulty</Text>
            <View style={styles.diffRow}>
              {DIFFICULTIES.map(d => {
                const dc = DIFF_COLORS[d];
                return (
                  <TouchableOpacity
                    key={d}
                    style={[
                      styles.diffOption,
                      editDiff === d && { backgroundColor: dc.bg, borderColor: dc.text },
                    ]}
                    onPress={() => setEditDiff(d)}
                  >
                    <Text style={[styles.diffOptionText, editDiff === d && { color: dc.text }]}>{d}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.modalBtns}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setEditingCard(null)}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={saveEdit}>
                <Text style={styles.saveBtnText}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#7C3AED' },
  header: {
    backgroundColor: '#7C3AED',
    paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: '700' },
  headerSub: { color: '#C4B5FD', fontSize: 13, fontWeight: '600', marginTop: 2 },
  addBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20,
    paddingVertical: 8, paddingHorizontal: 14,
  },
  addBtnText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  list: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 24, backgroundColor: '#F5F0FF' },
  card: {
    backgroundColor: '#fff', borderRadius: 16, padding: 16,
    marginBottom: 10, borderWidth: 0.5, borderColor: '#E5E7EB',
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  cardNum: { color: '#A78BFA', fontSize: 12, fontWeight: '700' },
  diffBadge: { borderRadius: 99, paddingHorizontal: 10, paddingVertical: 3 },
  diffText: { fontSize: 11, fontWeight: '800' },
  cardQ: { fontSize: 14, fontWeight: '700', color: '#1E1B4B', marginBottom: 6 },
  cardA: { fontSize: 13, color: '#6B7280', lineHeight: 18, marginBottom: 12 },
  cardActions: { flexDirection: 'row', gap: 10, borderTopWidth: 0.5, borderTopColor: '#F3F4F6', paddingTop: 12 },
  editBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 6, backgroundColor: '#F3F0FF', borderRadius: 10, paddingVertical: 10,
  },
  editBtnText: { color: '#7C3AED', fontSize: 13, fontWeight: '700' },
  deleteBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 6, backgroundColor: '#FEF2F2', borderRadius: 10, paddingVertical: 10,
  },
  deleteBtnText: { color: '#DC2626', fontSize: 13, fontWeight: '700' },

  modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)' },
  modalSheet: {
    backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28,
    padding: 24, paddingBottom: 36,
  },
  modalHandle: {
    width: 40, height: 4, backgroundColor: '#E5E7EB',
    borderRadius: 99, alignSelf: 'center', marginBottom: 20,
  },
  modalTitle: { fontSize: 18, fontWeight: '700', color: '#1E1B4B', marginBottom: 20 },
  inputLabel: { fontSize: 12, fontWeight: '700', color: '#7C3AED', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 },
  input: {
    backgroundColor: '#F9FAFB', borderRadius: 12, borderWidth: 0.5,
    borderColor: '#E5E7EB', padding: 14, fontSize: 15, color: '#111827',
    marginBottom: 16, textAlignVertical: 'top',
  },
  diffRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  diffOption: {
    flex: 1, paddingVertical: 10, borderRadius: 10,
    borderWidth: 0.5, borderColor: '#E5E7EB',
    alignItems: 'center', backgroundColor: '#F9FAFB',
  },
  diffOptionText: { fontSize: 13, fontWeight: '700', color: '#6B7280' },
  modalBtns: { flexDirection: 'row', gap: 10 },
  cancelBtn: {
    flex: 1, backgroundColor: '#F3F4F6', borderRadius: 14,
    paddingVertical: 15, alignItems: 'center',
  },
  cancelBtnText: { color: '#6B7280', fontSize: 15, fontWeight: '700' },
  saveBtn: {
    flex: 2, backgroundColor: '#7C3AED', borderRadius: 14,
    paddingVertical: 15, alignItems: 'center',
  },
  saveBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
