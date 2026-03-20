import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserWriting, Topic } from '../types';
import { mockUserWritings } from '../data/mock_user_writings';
import { topics } from '../data/topics';

interface AppContextType {
  writings: UserWriting[];
  addWriting: (writing: UserWriting) => void;
  updateWriting: (id: string, updates: Partial<UserWriting>) => void;
  getTopicById: (id: string) => Topic | undefined;
  currentWritingSession: Partial<UserWriting> | null;
  setCurrentWritingSession: (session: Partial<UserWriting> | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [writings, setWritings] = useState<UserWriting[]>(() => {
    const saved = localStorage.getItem('nghiluan10_writings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return mockUserWritings;
      }
    }
    return mockUserWritings;
  });

  const [currentWritingSession, setCurrentWritingSession] = useState<Partial<UserWriting> | null>(null);

  useEffect(() => {
    localStorage.setItem('nghiluan10_writings', JSON.stringify(writings));
  }, [writings]);

  const addWriting = (writing: UserWriting) => {
    setWritings(prev => [writing, ...prev]);
  };

  const updateWriting = (id: string, updates: Partial<UserWriting>) => {
    setWritings(prev => prev.map(w => w.writing_id === id ? { ...w, ...updates, updated_at: new Date().toISOString() } : w));
  };

  const getTopicById = (id: string) => {
    return topics.find(t => t.topic_id === id);
  };

  return (
    <AppContext.Provider value={{ writings, addWriting, updateWriting, getTopicById, currentWritingSession, setCurrentWritingSession }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
