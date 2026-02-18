
import React, { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';

const InstallPrompt = () => {
    const [deferredPrompt, setDeferredPrompt] = useState(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handler = (e) => {
            // Prevent Chrome 67 and earlier from automatically showing the prompt
            e.preventDefault();
            // Stash the event so it can be triggered later.
            setDeferredPrompt(e);
            // Update UI notify the user they can add to home screen
            setIsVisible(true);
        };

        window.addEventListener('beforeinstallprompt', handler);

        return () => {
            window.removeEventListener('beforeinstallprompt', handler);
        };
    }, []);

    const handleInstall = async () => {
        if (!deferredPrompt) return;

        // Show the prompt
        deferredPrompt.prompt();

        // Wait for the user to respond to the prompt
        const { outcome } = await deferredPrompt.userChoice;

        if (outcome === 'accepted') {
            console.log('User accepted the install prompt');
            setIsVisible(false);
        } else {
            console.log('User dismissed the install prompt');
        }

        setDeferredPrompt(null);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 bg-gray-800 border border-gray-700 p-4 rounded-xl shadow-2xl z-50 animate-in slide-in-from-bottom-5">
            <div className="flex items-start justify-between">
                <div className="flex-1 mr-4">
                    <h3 className="text-white font-semibold flex items-center gap-2 mb-1">
                        <Download className="w-5 h-5 text-primary" />
                        Install App
                    </h3>
                    <p className="text-sm text-gray-400">
                        Install CrossFit Tracker for a better mobile experience and offline access.
                    </p>
                </div>
                <button
                    onClick={() => setIsVisible(false)}
                    className="text-gray-400 hover:text-white p-1"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>
            <button
                onClick={handleInstall}
                className="w-full mt-4 bg-primary text-black font-semibold py-2 px-4 rounded-lg hover:bg-opacity-90 transition-colors"
            >
                Install Now
            </button>
        </div>
    );
};

export default InstallPrompt;
