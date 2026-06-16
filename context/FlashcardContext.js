import React, { createContext, useContext, useState } from 'react';

const FlashcardContext = createContext();

const initialCards = [
  {
    id: '1',
    question: 'What is the powerhouse of the cell?',
    answer: 'The Mitochondria is the powerhouse of the cell — it generates ATP through cellular respiration.',
    difficulty: 'Hard',
    deck: 'Biology 101',
  },
  {
    id: '2',
    question: 'What is osmosis?',
    answer: 'Osmosis is the movement of water molecules through a semi-permeable membrane from a region of lower solute concentration to higher solute concentration.',
    difficulty: 'Medium',
    deck: 'Biology 101',
  },
  {
    id: '3',
    question: 'Define meiosis.',
    answer: 'Meiosis is a type of cell division that produces four daughter cells, each with half the number of chromosomes of the parent cell. It is used for sexual reproduction.',
    difficulty: 'Medium',
    deck: 'Biology 101',
  },
  {
    id: '4',
    question: 'What is photosynthesis?',
    answer: 'Photosynthesis is the process by which green plants use sunlight, water, and CO₂ to produce glucose and oxygen.',
    difficulty: 'Easy',
    deck: 'Biology 101',
  },
  {
    id: '5',
    question: 'What is the function of the nucleus?',
    answer: 'The nucleus is the control center of the cell. It contains DNA and coordinates cell activities including growth, metabolism, protein synthesis, and reproduction.',
    difficulty: 'Easy',
    deck: 'Biology 101',
  },
];

export function FlashcardProvider({ children }) {
  const [cards, setCards] = useState(initialCards);
  const [sessionStats, setSessionStats] = useState({ correct: 0, incorrect: 0 });

  const addCard = (card) => {
    setCards(prev => [...prev, { ...card, id: Date.now().toString() }]);
  };

  const updateCard = (id, updated) => {
    setCards(prev => prev.map(c => (c.id === id ? { ...c, ...updated } : c)));
  };

  const deleteCard = (id) => {
    setCards(prev => prev.filter(c => c.id !== id));
  };

  const markCorrect = () => setSessionStats(s => ({ ...s, correct: s.correct + 1 }));
  const markIncorrect = () => setSessionStats(s => ({ ...s, incorrect: s.incorrect + 1 }));
  const resetSession = () => setSessionStats({ correct: 0, incorrect: 0 });

  return (
    <FlashcardContext.Provider
      value={{ cards, addCard, updateCard, deleteCard, sessionStats, markCorrect, markIncorrect, resetSession }}
    >
      {children}
    </FlashcardContext.Provider>
  );
}

export function useFlashcards() {
  return useContext(FlashcardContext);
}
