import React, { createContext, useContext, useState, useEffect } from 'react';

const CrossFitContext = createContext();

const STORAGE_KEY = 'crossfit_tracker_data';

const DEFAULT_STATE = {
    apiKey: '',
    profile: { height: '', weight: '', age: '', gender: 'male' },
    history: [], // Array of { id, exerciseId, date, weight, notes }
    customExercises: [], // Array of { id, name, type }
    wods: [] // Array of { id, date, title, warmup, strength, metcon, notes }
};

export const CrossFitProvider = ({ children }) => {
    const [state, setState] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : DEFAULT_STATE;
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }, [state]);

    const updateProfile = (profileData) => {
        setState(prev => ({ ...prev, profile: { ...prev.profile, ...profileData } }));
    };

    const updateApiKey = (key) => {
        setState(prev => ({ ...prev, apiKey: key }));
    };

    const generateId = () => {
        if (window.crypto && window.crypto.randomUUID) {
            return window.crypto.randomUUID();
        }
        return Date.now().toString(36) + Math.random().toString(36).substring(2);
    };

    const addHistoryEntry = (entry) => {
        const newEntry = {
            ...entry,
            id: generateId(),
            date: entry.date || new Date().toISOString().split('T')[0]
        };
        setState(prev => ({ ...prev, history: [newEntry, ...prev.history] }));
    };

    const addCustomExercise = (exercise) => {
        const newExercise = { ...exercise, id: generateId() };
        setState(prev => ({ ...prev, customExercises: [...prev.customExercises, newExercise] }));
    };

    const addWod = (wod) => {
        const newWod = {
            ...wod,
            id: generateId(),
            date: wod.date || new Date().toISOString().split('T')[0]
        };
        setState(prev => ({ ...prev, wods: [newWod, ...(prev.wods || [])] }));
    };

    const getExerciseHistory = (exerciseId) => {
        return state.history.filter(h => h.exerciseId === exerciseId).sort((a, b) => new Date(b.date) - new Date(a.date));
    };

    const getPersonalBest = (exerciseId) => {
        const history = getExerciseHistory(exerciseId);
        if (history.length === 0) return 0;
        return Math.max(...history.map(h => Number(h.weight)));
    };

    const deleteHistoryEntry = (id) => {
        setState(prev => ({
            ...prev,
            history: prev.history.filter(h => h.id !== id)
        }));
    };

    const deleteWod = (id) => {
        setState(prev => ({
            ...prev,
            wods: (prev.wods || []).filter(w => w.id !== id)
        }));
    };

    return (
        <CrossFitContext.Provider value={{
            state,
            updateProfile,
            updateApiKey,
            addHistoryEntry,
            deleteHistoryEntry,
            addCustomExercise,
            getExerciseHistory,
            getPersonalBest,
            addWod,
            deleteWod
        }}>
            {children}
        </CrossFitContext.Provider>
    );
};

export const useCrossFit = () => useContext(CrossFitContext);
