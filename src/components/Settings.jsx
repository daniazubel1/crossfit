import React, { useState } from 'react';
import { useCrossFit } from '../context/CrossFitContext';
import { Settings as SettingsIcon, Save, Key, ShieldCheck } from 'lucide-react';

const Settings = () => {
    const { state, updateApiKey } = useCrossFit();
    const [apiKeyInput, setApiKeyInput] = useState(state.apiKey || '');
    const [saved, setSaved] = useState(false);

    const handleSave = (e) => {
        e.preventDefault();
        updateApiKey(apiKeyInput);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8 pb-20">
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-white">
                    <SettingsIcon className="text-gray-400" /> App Settings
                </h2>

                <div className="bg-blue-900/30 border border-blue-500/50 p-4 rounded-lg mb-6 flex gap-4">
                    <ShieldCheck className="text-blue-400 shrink-0 mt-1" />
                    <div>
                        <h3 className="font-bold text-blue-400 mb-1">Local Storage Security</h3>
                        <p className="text-sm text-gray-300">
                            Your API key is only stored locally in your browser and is never sent to our servers. It is strictly used to communicate directly with Google's Gemini API to scan your workouts.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSave} className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-gray-400 uppercase tracking-wide mb-2 flex items-center gap-2">
                            <Key size={16} /> Gemini API Key
                        </label>
                        <input
                            type="password"
                            value={apiKeyInput}
                            onChange={(e) => setApiKeyInput(e.target.value)}
                            className="w-full bg-gray-900 border border-gray-600 rounded p-3 text-white focus:outline-none focus:border-primary font-mono text-sm"
                            placeholder="AIzaSy..."
                        />
                        <p className="text-xs text-gray-500 mt-2">
                            Get your free API key from <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google AI Studio</a>.
                        </p>
                    </div>

                    <button
                        type="submit"
                        className="bg-primary hover:bg-blue-600 text-white font-bold py-2 px-6 rounded flex items-center justify-center gap-2 transition"
                    >
                        <Save size={18} /> {saved ? 'Saved!' : 'Save Settings'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Settings;
