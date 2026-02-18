import React, { useState, useMemo, useEffect } from 'react';
import { useCrossFit } from '../context/CrossFitContext';
import { STRENGTH_STANDARDS, SKILL_PROGRESSION } from '../data/standards';
import { Plus, Save, History, Trophy, Trash2, Dumbbell, Target, BookOpen, Youtube } from 'lucide-react';

const Tracker = () => {
    const { state, addHistoryEntry, deleteHistoryEntry, addCustomExercise, getExerciseHistory, getPersonalBest } = useCrossFit();
    const [selectedExercise, setSelectedExercise] = useState('');
    const [isCustomOpen, setIsCustomOpen] = useState(false);
    const [logData, setLogData] = useState({ weight: '', date: new Date().toISOString().split('T')[0], notes: '' });
    const [customExerciseName, setCustomExerciseName] = useState('');
    const [imageError, setImageError] = useState(false);
    const [fileExt, setFileExt] = useState('png');

    // Reset image state when selection changes
    useEffect(() => {
        setImageError(false);
        setFileExt('png');
    }, [selectedExercise]);

    // Flatten standard exercises for the dropdown
    const standardExercises = useMemo(() => {
        const strength = Object.entries(STRENGTH_STANDARDS).map(([key, data]) => ({
            id: key,
            name: key.replace(/_/g, ' ').toUpperCase(),
            type: 'strength',
            muscles: data.muscles,
            description: data.description,
            standards: data.standards,
            videoUrl: data.videoUrl
        }));

        // We could add skills here too if we want to track them by reps/time
        return strength;
    }, []);

    const allExercises = [...standardExercises, ...state.customExercises];

    const handleLogSubmit = (e) => {
        e.preventDefault();
        if (!selectedExercise) return;
        addHistoryEntry({
            exerciseId: selectedExercise,
            weight: logData.weight,
            date: logData.date,
            notes: logData.notes
        });
        setLogData({ ...logData, weight: '', notes: '' }); // Reset weight/notes but keep date
    };

    const handleCustomSubmit = (e) => {
        e.preventDefault();
        if (!customExerciseName) return;
        const newId = customExerciseName.toLowerCase().replace(/\s+/g, '-');
        addCustomExercise({ id: newId, name: customExerciseName, type: 'custom' });
        setCustomExerciseName('');
        setIsCustomOpen(false);
        setSelectedExercise(newId);
    };

    const currentHistory = useMemo(() => {
        return selectedExercise ? getExerciseHistory(selectedExercise) : [];
    }, [selectedExercise, state.history]);

    const currentPB = selectedExercise ? getPersonalBest(selectedExercise) : 0;

    return (
        <div className="max-w-4xl mx-auto space-y-8">

            {/* Exercise Selection */}
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <Trophy className="text-primary" /> Track Progress
                </h2>

                <div className="flex gap-4 mb-6">
                    <select
                        value={selectedExercise}
                        onChange={(e) => setSelectedExercise(e.target.value)}
                        className="flex-grow bg-gray-700 border border-gray-600 rounded p-3 text-white focus:outline-none focus:border-primary"
                    >
                        <option value="">Select an Exercise</option>
                        {allExercises.map(ex => (
                            <option key={ex.id} value={ex.id}>{ex.name}</option>
                        ))}
                    </select>
                    <button
                        onClick={() => setIsCustomOpen(!isCustomOpen)}
                        className="bg-gray-700 hover:bg-gray-600 text-white p-3 rounded border border-gray-600"
                        title="Add Custom Exercise"
                    >
                        <Plus />
                    </button>
                </div>

                {/* Custom Exercise Form */}
                {isCustomOpen && (
                    <form onSubmit={handleCustomSubmit} className="mb-6 p-4 bg-gray-700 rounded border border-gray-600 flex gap-2">
                        <input
                            type="text"
                            value={customExerciseName}
                            onChange={(e) => setCustomExerciseName(e.target.value)}
                            placeholder="Exercise Name (e.g. Bicep Curls)"
                            className="flex-grow bg-gray-800 border-none rounded p-2 text-white"
                            autoFocus
                        />
                        <button type="submit" className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded">
                            Add
                        </button>
                    </form>
                )}

                {/* Log Entry Form & Image */}
                {selectedExercise && (
                    <div className="space-y-6">
                        {/* Exercise Illustration */}
                        <div className="bg-white rounded-lg p-4 border border-gray-700 min-h-[200px] flex items-center justify-center relative overflow-hidden group">
                            {!imageError ? (
                                <img
                                    src={`/exercises/${selectedExercise}.${fileExt}`}
                                    alt="Exercise Illustration"
                                    className="max-h-64 w-full object-contain"
                                    onError={(e) => {
                                        if (fileExt === 'png') {
                                            setFileExt('jpg');
                                        } else if (fileExt === 'jpg') {
                                            setFileExt('jpeg');
                                        } else {
                                            setImageError(true);
                                            e.target.style.display = 'none';
                                        }
                                    }}
                                />
                            ) : (
                                <div className="flex flex-col items-center text-gray-400">
                                    <Dumbbell size={64} className="mb-2 opacity-20" strokeWidth={1} />
                                    <p className="text-sm font-medium text-gray-500">No illustration available</p>
                                    <p className="text-xs text-gray-400 mt-1">Add <code className="bg-gray-200 px-1 rounded text-gray-600">{selectedExercise}.png</code> to public/exercises/</p>
                                </div>
                            )}
                            {/* Gold Accent Overlay (Decorative) */}
                            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-primary/10 to-transparent pointer-events-none"></div>
                        </div>

                        {/* Exercise Details & Standards */}
                        {(() => {
                            const exData = allExercises.find(e => e.id === selectedExercise);
                            if (exData && exData.standards) {
                                const userWeight = parseFloat(state.profile.weight) || 0;
                                return (
                                    <div className="bg-gray-700/30 p-4 rounded-lg border border-gray-600">
                                        <div className="flex items-start gap-4 mb-4">
                                            <BookOpen className="text-primary shrink-0 mt-1" size={20} />
                                            <div>
                                                <p className="text-gray-300 text-sm leading-relaxed">{exData.description}</p>
                                                <div className="flex flex-wrap gap-2 mt-2">
                                                    {exData.muscles?.map(m => (
                                                        <span key={m} className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full border border-gray-600">
                                                            {m}
                                                        </span>
                                                    ))}
                                                </div>
                                                {exData.videoUrl && (
                                                    <a
                                                        href={exData.videoUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-2 mt-3 text-xs font-bold text-red-500 hover:text-red-400 bg-red-500/10 px-3 py-1.5 rounded transition-colors"
                                                    >
                                                        <Youtube size={16} /> Watch Tutorial
                                                    </a>
                                                )}
                                            </div>
                                        </div>

                                        {/* Strength Standards */}
                                        <div className="mt-4">
                                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                                                <Target size={14} /> Strength Goals {userWeight > 0 ? `(at ${userWeight}kg BW)` : '(Update profile for exact goals)'}
                                            </h4>

                                            {(() => {
                                                const experience = state.profile.experience || 'beginner';
                                                const levels = ['novice', 'beginner', 'intermediate', 'advanced'];
                                                const userIdx = levels.indexOf(experience);

                                                // Calculate Foundation (Novice) Standard
                                                const foundationStd = (exData.standards.beginner * 0.6).toFixed(2);

                                                // Define View Modes
                                                // If Novice/Beginner: Show Foundation, Beginner, Intermediate
                                                // If Inter/Adv: Show Beginner, Intermediate, Elite
                                                const showFoundation = userIdx <= 1; // Novice or Beginner

                                                const cols = showFoundation
                                                    ? [
                                                        { label: 'Foundation', std: foundationStd, color: 'text-blue-400', key: 'novice', highlight: experience === 'novice' },
                                                        { label: 'Beginner', std: exData.standards.beginner, color: 'text-green-400', key: 'beginner', highlight: experience === 'beginner' },
                                                        { label: 'Intermediate', std: exData.standards.intermediate, color: 'text-primary', key: 'intermediate', highlight: experience === 'intermediate' }
                                                    ]
                                                    : [
                                                        { label: 'Beginner', std: exData.standards.beginner, color: 'text-green-400', key: 'beginner', highlight: false },
                                                        { label: 'Intermediate', std: exData.standards.intermediate, color: 'text-primary', key: 'intermediate', highlight: experience === 'intermediate' || experience === '1-3 years' },
                                                        { label: 'Elite', std: exData.standards.elite, color: 'text-purple-400', key: 'advanced', highlight: experience === 'advanced' }
                                                    ];

                                                return (
                                                    <div className="grid grid-cols-3 gap-2">
                                                        {cols.map((col, idx) => {
                                                            const weight = userWeight > 0
                                                                ? (col.std * userWeight).toFixed(1)
                                                                : col.std + 'x';

                                                            return (
                                                                <div key={idx} className={`bg-gray-800 p-2 rounded border ${col.highlight ? 'border-primary ring-1 ring-primary' : 'border-gray-700'} text-center relative overflow-hidden transition-all`}>
                                                                    {col.highlight && <div className="absolute top-0 left-0 w-full h-1 bg-primary"></div>}
                                                                    <p className={`text-[10px] ${col.color} uppercase font-bold`}>{col.label}</p>
                                                                    <p className="font-bold text-white text-lg">
                                                                        {weight} <span className="text-xs text-gray-500">{userWeight > 0 ? 'kg' : 'BW'}</span>
                                                                    </p>
                                                                    {col.highlight && <span className="text-[10px] text-gray-400 block -mt-1">Your Goal</span>}
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                );
                                            })()}
                                        </div>
                                    </div>
                                );
                            }
                            return null;
                        })()}

                        <form onSubmit={handleLogSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                            <div>
                                <label className="block text-xs text-gray-400 mb-1">Date</label>
                                <input
                                    type="date"
                                    value={logData.date}
                                    onChange={(e) => setLogData({ ...logData, date: e.target.value })}
                                    className="w-full bg-gray-700 border-none rounded p-2 text-white"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs text-gray-400 mb-1">Weight (kg) / Score</label>
                                <input
                                    type="number"
                                    value={logData.weight}
                                    onChange={(e) => setLogData({ ...logData, weight: e.target.value })}
                                    className="w-full bg-gray-700 border-none rounded p-2 text-white"
                                    placeholder="0"
                                    step="0.5"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs text-gray-400 mb-1">Notes</label>
                                <input
                                    type="text"
                                    value={logData.notes}
                                    onChange={(e) => setLogData({ ...logData, notes: e.target.value })}
                                    className="w-full bg-gray-700 border-none rounded p-2 text-white"
                                    placeholder="Optional"
                                />
                            </div>
                            <button type="submit" className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-2 px-4 rounded flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform md:mt-0 mt-2">
                                <Save size={18} /> Log Request
                            </button>
                        </form>
                    </div>
                )}
            </div>

            {/* History & Stats */}
            {selectedExercise && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* History List */}
                    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <History className="text-gray-400" /> History
                        </h3>
                        <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                            {currentHistory.length === 0 ? (
                                <p className="text-gray-500 text-sm">No history yet.</p>
                            ) : (
                                currentHistory.map((entry) => (
                                    <div key={entry.id} className="flex justify-between items-center bg-gray-700 p-3 rounded group">
                                        <div>
                                            <span className="font-bold text-lg text-white">{entry.weight} <span className="text-xs text-gray-400">kg</span></span>
                                            {entry.notes && <p className="text-xs text-gray-400">{entry.notes}</p>}
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="text-sm text-gray-400">{entry.date}</span>
                                            <button
                                                onClick={() => {
                                                    if (window.confirm('Delete this log?')) {
                                                        deleteHistoryEntry(entry.id);
                                                    }
                                                }}
                                                className="text-gray-500 hover:text-red-500 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition"
                                                title="Delete Log"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Stats / PR Card */}
                    <div className="bg-gray-800 p-6 rounded-lg shadow-lg flex flex-col items-center justify-center text-center">
                        <h3 className="text-gray-400 uppercase tracking-widest text-sm mb-2">Personal Record</h3>
                        <div className="text-5xl font-black text-secondary mb-2">
                            {currentPB} <span className="text-xl text-gray-500 font-normal">kg</span>
                        </div>
                        <p className="text-sm text-gray-500">Best performance recorded</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Tracker;
