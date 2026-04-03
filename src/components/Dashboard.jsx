import React, { useMemo, useState } from 'react';
import { useCrossFit } from '../context/CrossFitContext';
import { getRecommendations } from '../utils/feedback';
import { Link } from 'react-router-dom';
import { Activity, TrendingUp, Trophy, ArrowLeft, Calendar, Dumbbell, Flame } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const Dashboard = () => {
    const { state, getPersonalBest } = useCrossFit();
    const [viewMode, setViewMode] = useState('dashboard'); // 'dashboard', 'history', 'exercises'
    const { primary, insights } = useMemo(() => getRecommendations(state), [state]);

    // Group history by exercise for charts
    const exerciseData = useMemo(() => {
        const grouped = {};
        state.history.forEach(entry => {
            if (!grouped[entry.exerciseId]) {
                grouped[entry.exerciseId] = [];
            }
            grouped[entry.exerciseId].push(entry);
        });

        // Sort entries by date
        Object.keys(grouped).forEach(key => {
            grouped[key].sort((a, b) => new Date(a.date) - new Date(b.date));
        });

        return grouped;
    }, [state.history]);

    // All history flat list for "Total Sets" view
    const fullHistory = useMemo(() => {
        return [...state.history].sort((a, b) => new Date(b.date) - new Date(a.date));
    }, [state.history]);

    // Exercise Summary for "Exercises Tracked" view
    const exerciseSummary = useMemo(() => {
        return Object.keys(exerciseData).map(id => {
            const entries = exerciseData[id];
            const lastEntry = entries[entries.length - 1];
            return {
                id,
                name: getExerciseName(id),
                lastDate: lastEntry.date,
                lastWeight: lastEntry.weight,
                pr: getPersonalBest(id),
                count: entries.length
            };
        });
    }, [exerciseData]);

    function getExerciseName(id) {
        const custom = state.customExercises.find(e => e.id === id);
        if (custom) return custom.name;
        return id.replace(/_/g, ' ').toUpperCase();
    }

    const stats = {
        uniqueExercises: Object.keys(exerciseData).length,
        totalWorkouts: state.history.length
    };

    // --- SUB-VIEWS ---

    if (viewMode === 'history') {
        return (
            <div className="max-w-4xl mx-auto space-y-6 pb-20">
                <button onClick={() => setViewMode('dashboard')} className="flex items-center gap-2 text-gray-400 hover:text-white mb-4">
                    <ArrowLeft size={20} /> Back to Dashboard
                </button>
                <h2 className="text-2xl font-bold flex items-center gap-2"><Activity className="text-secondary" /> History Log</h2>
                <div className="bg-gray-800 rounded-lg shadow overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-700 text-gray-400 uppercase text-xs">
                            <tr>
                                <th className="p-4">Date</th>
                                <th className="p-4">Exercise</th>
                                <th className="p-4">Weight</th>
                                <th className="p-4">Notes</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                            {fullHistory.map(entry => (
                                <tr key={entry.id} className="hover:bg-gray-750">
                                    <td className="p-4 text-gray-300">{entry.date}</td>
                                    <td className="p-4 font-bold text-white">{getExerciseName(entry.exerciseId)}</td>
                                    <td className="p-4 text-secondary">{entry.weight} kg</td>
                                    <td className="p-4 text-gray-500 text-sm">{entry.notes || '-'}</td>
                                </tr>
                            ))}
                            {fullHistory.length === 0 && (
                                <tr><td colSpan="4" className="p-8 text-center text-gray-500">No logs found.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    }

    if (viewMode === 'exercises') {
        return (
            <div className="max-w-4xl mx-auto space-y-6 pb-20">
                <button onClick={() => setViewMode('dashboard')} className="flex items-center gap-2 text-gray-400 hover:text-white mb-4">
                    <ArrowLeft size={20} /> Back to Dashboard
                </button>
                <h2 className="text-2xl font-bold flex items-center gap-2"><Dumbbell className="text-purple-400" /> Exercises Tracked</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {exerciseSummary.map(ex => (
                        <div key={ex.id} className="bg-gray-800 p-4 rounded-lg shadow hover:bg-gray-750 transition flex justify-between items-center">
                            <div>
                                <h3 className="font-bold text-lg">{ex.name}</h3>
                                <p className="text-gray-400 text-xs">Last: {ex.lastWeight}kg on {ex.lastDate}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xl font-bold text-white">{ex.pr} <span className="text-xs text-gray-500">PR</span></p>
                                <p className="text-xs text-gray-500">{ex.count} logs</p>
                            </div>
                        </div>
                    ))}
                    {exerciseSummary.length === 0 && (
                        <p className="text-gray-500 col-span-2 text-center p-8">No exercises tracked yet.</p>
                    )}
                </div>
            </div>
        );
    }

    // --- MAIN DASHBOARD ---

    return (
        <div className="max-w-6xl mx-auto space-y-8 pb-10">
            {/* Header */}
            <div className="flex justify-between items-end border-b border-gray-700 pb-4">
                <div>
                    <h1 className="text-3xl font-bold">Dashboard</h1>
                    <p className="text-gray-400">Track your improvement</p>
                </div>
            </div>

            {/* Recommendation */}
            {/* Main Focus & Insights */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-gradient-to-r from-gray-800 to-gray-900 p-6 rounded-lg shadow-lg border-l-4 border-primary">
                    <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
                        <TrendingUp className="text-primary" /> Recommended Focus
                    </h2>
                    <h3 className="text-lg font-semibold text-white mb-1">{primary?.title}</h3>
                    <p className="text-gray-300 mb-4">{primary?.description}</p>
                    {primary?.action && (
                        <Link
                            to={primary.action}
                            className="inline-block bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded text-sm font-bold transition"
                        >
                            Go to Action
                        </Link>
                    )}
                </div>

                {/* Other Insights List */}
                <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h2 className="text-lg font-bold mb-4 text-gray-200">Other Insights</h2>
                    {insights?.length > 0 ? (
                        <div className="space-y-4 max-h-[150px] overflow-y-auto pr-2 custom-scrollbar">
                            {insights.map((insight, idx) => (
                                <div key={idx} className="border-l-2 border-gray-600 pl-3">
                                    <h4 className="text-sm font-bold text-gray-300">{insight.title}</h4>
                                    <p className="text-xs text-gray-500">{insight.description}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500 text-sm">Log more workouts to unlock detailed correlations.</p>
                    )}
                </div>
            </div>

            {/* Clickable Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div
                    onClick={() => setViewMode('history')}
                    className="bg-gray-800 p-6 rounded-lg shadow flex items-center gap-4 cursor-pointer hover:bg-gray-750 transition border border-transparent hover:border-gray-600"
                >
                    <div className="bg-gray-700 p-3 rounded-full text-secondary">
                        <Activity />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-white">{stats.totalWorkouts}</p>
                        <p className="text-sm text-gray-400">Total Sets Logged</p>
                        <p className="text-xs text-primary mt-1">Tap for details</p>
                    </div>
                </div>
                <div
                    onClick={() => setViewMode('exercises')}
                    className="bg-gray-800 p-6 rounded-lg shadow flex items-center gap-4 cursor-pointer hover:bg-gray-750 transition border border-transparent hover:border-gray-600"
                >
                    <div className="bg-gray-700 p-3 rounded-full text-purple-400">
                        <Dumbbell />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-white">{stats.uniqueExercises}</p>
                        <p className="text-sm text-gray-400">Exercises Tracked</p>
                        <p className="text-xs text-primary mt-1">Tap for details</p>
                    </div>
                </div>
                <Link to="/wod"
                    className="bg-gray-800 p-6 rounded-lg shadow flex items-center gap-4 cursor-pointer hover:bg-gray-750 transition border border-transparent hover:border-gray-600 block"
                >
                    <div className="bg-gray-700 p-3 rounded-full text-orange-500">
                        <Flame />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-white">{state.wods?.length || 0}</p>
                        <p className="text-sm text-gray-400">WODs Completed</p>
                        <p className="text-xs text-primary mt-1">Tap to log more</p>
                    </div>
                </Link>
            </div>

            {/* Achievements & Charts Grid */}
            <h2 className="text-2xl font-bold mt-8 mb-4 flex items-center gap-2">
                <Trophy className="text-yellow-500" /> Your Achievements
            </h2>

            {
                Object.keys(exerciseData).length === 0 ? (
                    <div className="text-center p-10 bg-gray-800 rounded-lg border border-dashed border-gray-700">
                        <p className="text-gray-400">No exercises logged yet.</p>
                        <Link to="/tracker" className="text-primary mt-2 inline-block hover:underline">Log your first workout</Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {Object.entries(exerciseData).map(([exerciseId, entries]) => {
                            const name = getExerciseName(exerciseId);
                            const pr = getPersonalBest(exerciseId);
                            const isChart = entries.length > 1;

                            return (
                                <div key={exerciseId} className="bg-gray-800 p-4 rounded-lg shadow-lg flex flex-col">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="font-bold text-lg text-white truncate w-3/4" title={name}>{name}</h3>
                                        <span className="bg-gray-700 text-xs px-2 py-1 rounded text-gray-300">Max: {pr}kg</span>
                                    </div>

                                    <div className="flex-grow flex items-center justify-center min-h-[150px]">
                                        {isChart ? (
                                            <div className="w-full h-[150px] text-xs">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <LineChart data={entries}>
                                                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                                        <XAxis
                                                            dataKey="date"
                                                            tick={{ fontSize: 10, fill: '#9CA3AF' }}
                                                            tickFormatter={(value) => {
                                                                // Handle both "YYYY-MM-DD" and ISO timestamps
                                                                const dateStr = value.split('T')[0];
                                                                const [year, month, day] = dateStr.split('-');
                                                                return `${month}/${day}`;
                                                            }}
                                                            interval="preserveStartEnd"
                                                        />
                                                        <YAxis domain={['auto', 'auto']} stroke="#9CA3AF" width={30} />
                                                        <Tooltip
                                                            contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', color: '#fff' }}
                                                            itemStyle={{ color: '#D4AF37' }}
                                                        />
                                                        <Line type="monotone" dataKey="weight" stroke="#D4AF37" strokeWidth={3} dot={{ r: 4, fill: '#D4AF37' }} activeDot={{ r: 6 }} />
                                                    </LineChart>
                                                </ResponsiveContainer>
                                            </div>
                                        ) : (
                                            <div className="text-center">
                                                <p className="text-gray-500 text-sm">Single Record</p>
                                                <p className="text-4xl font-black text-white mt-2">{entries[0].weight}</p>
                                                <p className="text-xs text-gray-400 mt-1">{entries[0].date}</p>
                                            </div>
                                        )}
                                    </div>
                                    {isChart && <p className="text-center text-xs text-gray-500 mt-2">{entries.length} sessions tracked</p>}
                                </div>
                            );
                        })}
                    </div>
                )
            }
        </div >
    );
};

export default Dashboard;
