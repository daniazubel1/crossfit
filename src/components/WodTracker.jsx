import React, { useState, useMemo } from 'react';
import { useCrossFit } from '../context/CrossFitContext';
import { Save, History, Trash2, Flame, Calendar, Activity, Clock, Image as ImageIcon } from 'lucide-react';
import { scanWorkoutImage } from '../utils/useWorkoutScanner';

const WodTracker = () => {
    const { state, addWod, deleteWod } = useCrossFit();
    
    const initialFormState = {
        title: '',
        date: new Date().toISOString().split('T')[0],
        warmup: '',
        strength: '',
        metcon: {
            type: 'Chipper',
            timeCap: '',
            description: '',
            score: ''
        },
        notes: ''
    };

    const [wodData, setWodData] = useState(initialFormState);
    const [isScanning, setIsScanning] = useState(false);
    const [scanError, setScanError] = useState('');

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setScanError('');
        setIsScanning(true);

        const reader = new FileReader();
        reader.onloadend = async () => {
            try {
                const parsedData = await scanWorkoutImage(reader.result, file.type, state.apiKey);
                setWodData(prev => ({
                    ...prev,
                    warmup: parsedData.warmup || prev.warmup,
                    strength: parsedData.strength || prev.strength,
                    metcon: {
                        ...prev.metcon,
                        type: parsedData.metcon?.type || prev.metcon.type,
                        timeCap: parsedData.metcon?.timeCap || prev.metcon.timeCap,
                        description: parsedData.metcon?.description || prev.metcon.description
                    }
                }));
            } catch (err) {
                setScanError(err.message);
            } finally {
                setIsScanning(false);
            }
        };
        reader.readAsDataURL(file);
    };

    const handleMetconChange = (field, value) => {
        setWodData(prev => ({
            ...prev,
            metcon: {
                ...prev.metcon,
                [field]: value
            }
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        addWod(wodData);
        setWodData({ ...initialFormState, date: wodData.date }); // Reset form but keep date
    };

    const sortedWods = useMemo(() => {
        return [...(state.wods || [])].sort((a, b) => new Date(b.date) - new Date(a.date));
    }, [state.wods]);

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20">
            {/* WOD Logger Form */}
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-white">
                    <Flame className="text-orange-500" /> Log Daily WOD
                </h2>

                {/* Auto-Scan Upload Button */}
                <div className="flex flex-col md:flex-row items-center justify-between mb-6 bg-gray-900 border border-secondary/30 p-4 rounded-lg shadow-inner gap-4">
                    <div>
                        <h3 className="text-white font-bold flex items-center gap-2"><ImageIcon className="text-secondary" size={18} /> Auto-Scan Workout</h3>
                        <p className="text-xs text-gray-400">Upload a screenshot of your WOD to auto-fill the form.</p>
                    </div>
                    {scanError && <p className="text-red-400 text-xs font-bold">{scanError}</p>}
                    <label className={`cursor-pointer px-4 py-2 rounded text-sm font-bold flex items-center gap-2 transition ${isScanning ? 'bg-gray-700 text-gray-400' : 'bg-orange-500 hover:bg-orange-600 text-white'}`}>
                        {isScanning ? <Activity className="animate-spin" size={16} /> : <ImageIcon size={16} />}
                        {isScanning ? 'Scanning...' : 'Upload Image'}
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" disabled={isScanning} />
                    </label>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2"><Calendar size={14} className="inline mr-1"/> Date</label>
                            <input
                                type="date"
                                value={wodData.date}
                                onChange={(e) => setWodData({ ...wodData, date: e.target.value })}
                                className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white focus:outline-none focus:border-primary transition-colors"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">Session Title</label>
                            <input
                                type="text"
                                value={wodData.title}
                                onChange={(e) => setWodData({ ...wodData, title: e.target.value })}
                                placeholder="e.g. Thursday Session"
                                className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white focus:outline-none focus:border-primary transition-colors"
                            />
                        </div>
                    </div>

                    {/* Warmup & Strength */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-gray-700/30 p-4 rounded-lg border border-gray-700">
                            <label className="block text-sm font-bold text-gray-300 mb-2">Warm-up</label>
                            <textarea
                                value={wodData.warmup}
                                onChange={(e) => setWodData({ ...wodData, warmup: e.target.value })}
                                className="w-full bg-gray-900 border border-gray-600 rounded p-3 text-white h-24 focus:outline-none focus:border-primary custom-scrollbar resize-y"
                                placeholder="List warm-up activities..."
                            />
                        </div>
                        
                        <div className="bg-gray-700/30 p-4 rounded-lg border border-gray-700">
                            <label className="block text-sm font-bold text-gray-300 mb-2">Strength / Skill</label>
                            <textarea
                                value={wodData.strength}
                                onChange={(e) => setWodData({ ...wodData, strength: e.target.value })}
                                className="w-full bg-gray-900 border border-gray-600 rounded p-3 text-white h-24 focus:outline-none focus:border-primary custom-scrollbar resize-y"
                                placeholder="5 sets / 60-90s rest...&#10;8 close grip bench press"
                            />
                        </div>
                    </div>

                    {/* Metcon Block */}
                    <div className="bg-gray-900 p-5 rounded-lg border-l-4 border-orange-500 shadow-inner">
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <Activity className="text-orange-500" size={20} /> Metcon Details
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                            <div>
                                <label className="block text-xs text-gray-400 mb-1">Workout Type</label>
                                <select
                                    value={wodData.metcon.type}
                                    onChange={(e) => handleMetconChange('type', e.target.value)}
                                    className="w-full bg-gray-800 border border-gray-700 rounded p-2 text-white"
                                >
                                    <option value="Chipper">Chipper</option>
                                    <option value="AMRAP">AMRAP</option>
                                    <option value="For Time">For Time</option>
                                    <option value="EMOM">EMOM</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs text-gray-400 mb-1">Time Cap / Format</label>
                                <input
                                    type="text"
                                    value={wodData.metcon.timeCap}
                                    onChange={(e) => handleMetconChange('timeCap', e.target.value)}
                                    placeholder="e.g. 14 min"
                                    className="w-full bg-gray-800 border border-gray-700 rounded p-2 text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-xs text-gray-400 mb-1 text-secondary font-bold">Your Score / Result</label>
                                <input
                                    type="text"
                                    value={wodData.metcon.score}
                                    onChange={(e) => handleMetconChange('score', e.target.value)}
                                    placeholder="Time (12:30) or Reps"
                                    className="w-full bg-gray-800 border border-secondary/50 rounded p-2 text-white focus:border-secondary"
                                />
                            </div>
                        </div>
                        
                        <label className="block text-xs text-gray-400 mb-1">Workout Description</label>
                        <textarea
                            value={wodData.metcon.description}
                            onChange={(e) => handleMetconChange('description', e.target.value)}
                            className="w-full bg-gray-800 border border-gray-700 rounded p-3 text-white h-32 focus:outline-none focus:border-orange-500 custom-scrollbar resize-y"
                            placeholder="15 dual db devil press&#10;15 pull ups&#10;20 box jumps..."
                        />
                    </div>

                    {/* Notes & Submit */}
                    <div className="flex flex-col md:flex-row gap-4 items-end">
                        <div className="flex-grow w-full">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">Personal Notes</label>
                            <input
                                type="text"
                                value={wodData.notes}
                                onChange={(e) => setWodData({ ...wodData, notes: e.target.value })}
                                placeholder="How did you feel? Modifiers?"
                                className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white focus:outline-none focus:border-primary transition-colors"
                            />
                        </div>
                        <button 
                            type="submit" 
                            className="w-full md:w-auto bg-primary hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-lg flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-lg shadow-primary/20"
                        >
                            <Save size={20} /> Save WOD
                        </button>
                    </div>
                </form>
            </div>

            {/* History List */}
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                    <History className="text-gray-400" /> WOD History
                </h3>
                
                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                    {sortedWods.length === 0 ? (
                        <div className="text-center p-8 bg-gray-900 rounded-lg border border-dashed border-gray-700">
                            <p className="text-gray-500">No WODs logged yet.</p>
                        </div>
                    ) : (
                        sortedWods.map((wod) => (
                            <div key={wod.id} className="bg-gray-900 rounded-lg p-5 border border-gray-700 relative group overflow-hidden">
                                {/* Decorative line */}
                                <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-50 group-hover:opacity-100 transition-opacity"></div>
                                
                                <div className="flex justify-between items-start mb-3 pl-2">
                                    <div>
                                        <h4 className="font-bold text-lg text-white">{wod.title || 'Workout'}</h4>
                                        <p className="text-sm text-gray-400 flex items-center gap-1">
                                            <Calendar size={12} /> {wod.date}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => {
                                            if (window.confirm('Delete this WOD entry?')) {
                                                deleteWod(wod.id);
                                            }
                                        }}
                                        className="text-gray-500 hover:text-red-500 bg-gray-800 p-2 rounded transition-colors opacity-100 md:opacity-0 md:group-hover:opacity-100"
                                        title="Delete WOD"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-2 mt-4 text-sm">
                                    {wod.strength && (
                                        <div>
                                            <p className="font-bold text-gray-300 mb-1 border-b border-gray-700 pb-1">Strength/Skill</p>
                                            <p className="text-gray-400 whitespace-pre-wrap">{wod.strength}</p>
                                        </div>
                                    )}
                                    {wod.metcon?.description && (
                                        <div className="bg-gray-800/50 p-3 rounded border border-orange-500/20">
                                            <div className="flex justify-between items-center mb-2 border-b border-gray-700 pb-1">
                                                <p className="font-bold text-orange-400 flex items-center gap-1">
                                                    <Flame size={14} /> {wod.metcon.type}
                                                </p>
                                                {wod.metcon.timeCap && <span className="text-xs text-gray-500 flex items-center gap-1"><Clock size={12}/> Cap: {wod.metcon.timeCap}</span>}
                                            </div>
                                            <p className="text-gray-300 whitespace-pre-wrap mb-3">{wod.metcon.description}</p>
                                            {wod.metcon.score && (
                                                <div className="bg-secondary/10 border border-secondary/30 text-secondary px-2 py-1 rounded inline-block font-bold">
                                                    Score: {wod.metcon.score}
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                                {wod.notes && (
                                    <div className="mt-4 pl-2 pt-3 border-t border-gray-800">
                                        <p className="text-xs text-gray-500 italic">Notes: {wod.notes}</p>
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default WodTracker;
