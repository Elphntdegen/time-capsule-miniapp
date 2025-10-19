'use client';

import { useState, useEffect } from 'react';

interface Capsule {
    id: string;
    message: string;
    openDate: string;
    createdAt: string;
    isOpen: boolean;
}

export default function TimeCapsule() {
    const [message, setMessage] = useState('');
    const [selectedDuration, setSelectedDuration] = useState('1month');
    const [capsules, setCapsules] = useState<Capsule[]>([]);
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        loadCapsules();
        const interval = setInterval(checkCapsules, 60000); // Check every minute
        return () => clearInterval(interval);
    }, []);

    const loadCapsules = () => {
        const saved = localStorage.getItem('timeCapsules');
        if (saved) {
            setCapsules(JSON.parse(saved));
        }
    };

    const checkCapsules = () => {
        const now = new Date().getTime();
        const updated = capsules.map(capsule => {
            if (!capsule.isOpen && new Date(capsule.openDate).getTime() <= now) {
                return { ...capsule, isOpen: true };
            }
            return capsule;
        });
        setCapsules(updated);
        localStorage.setItem('timeCapsules', JSON.stringify(updated));
    };

    const createCapsule = () => {
        if (!message.trim()) return;

        const now = new Date();
        let openDate = new Date();

        switch (selectedDuration) {
            case '1day':
                openDate.setDate(now.getDate() + 1);
                break;
            case '1week':
                openDate.setDate(now.getDate() + 7);
                break;
            case '1month':
                openDate.setMonth(now.getMonth() + 1);
                break;
            case '6months':
                openDate.setMonth(now.getMonth() + 6);
                break;
            case '1year':
                openDate.setFullYear(now.getFullYear() + 1);
                break;
            case '5years':
                openDate.setFullYear(now.getFullYear() + 5);
                break;
        }

        const newCapsule: Capsule = {
            id: Date.now().toString(),
            message,
            openDate: openDate.toISOString(),
            createdAt: now.toISOString(),
            isOpen: false,
        };

        const updated = [...capsules, newCapsule];
        setCapsules(updated);
        localStorage.setItem('timeCapsules', JSON.stringify(updated));

        setMessage('');
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    };

    const deleteCapsule = (id: string) => {
        const updated = capsules.filter(c => c.id !== id);
        setCapsules(updated);
        localStorage.setItem('timeCapsules', JSON.stringify(updated));
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const getTimeRemaining = (openDate: string) => {
        const now = new Date().getTime();
        const target = new Date(openDate).getTime();
        const diff = target - now;

        if (diff <= 0) return 'Ready to open!';

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

        if (days > 0) return `${days} days ${hours} hours`;
        return `${hours} hours`;
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
            <div className="max-w-4xl mx-auto py-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-5xl font-bold text-white mb-2">
                        🕰️ Time Capsule
                    </h1>
                    <p className="text-purple-200">Send messages to your future self</p>
                </div>

                {/* Success Message */}
                {showSuccess && (
                    <div className="mb-6 bg-green-500 text-white px-6 py-4 rounded-2xl text-center animate-bounce">
                        ✅ Capsule sealed! It will open when the time comes.
                    </div>
                )}

                {/* Create Capsule */}
                <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 mb-8 border border-white/20">
                    <h2 className="text-2xl font-bold text-white mb-4">
                        📝 Create New Capsule
                    </h2>

                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your message to the future... How are you feeling? What are your goals?"
                        className="w-full h-32 px-4 py-3 rounded-xl bg-white/20 text-white placeholder-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-400 mb-4"
                    />

                    <div className="mb-6">
                        <label className="text-white mb-2 block font-semibold">
                            When should it open?
                        </label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {[
                                { value: '1day', label: '1 Day' },
                                { value: '1week', label: '1 Week' },
                                { value: '1month', label: '1 Month' },
                                { value: '6months', label: '6 Months' },
                                { value: '1year', label: '1 Year' },
                                { value: '5years', label: '5 Years' },
                            ].map((duration) => (
                                <button
                                    key={duration.value}
                                    onClick={() => setSelectedDuration(duration.value)}
                                    className={`px-4 py-3 rounded-xl font-semibold transition ${selectedDuration === duration.value
                                            ? 'bg-purple-500 text-white'
                                            : 'bg-white/20 text-white hover:bg-white/30'
                                        }`}
                                >
                                    {duration.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={createCapsule}
                        disabled={!message.trim()}
                        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:scale-105 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        🔒 Seal Capsule
                    </button>
                </div>

                {/* Capsules List */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-4">
                        📦 My Capsules ({capsules.length})
                    </h2>

                    {capsules.length === 0 ? (
                        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-12 text-center border border-white/20">
                            <p className="text-white/70 text-lg">
                                No capsules yet. Create your first one! 🎁
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {capsules
                                .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                                .map((capsule) => (
                                    <div
                                        key={capsule.id}
                                        className={`backdrop-blur-lg rounded-2xl p-6 border transition ${capsule.isOpen
                                                ? 'bg-green-500/20 border-green-400/50'
                                                : 'bg-white/10 border-white/20'
                                            }`}
                                    >
                                        <div className="flex items-start justify-between mb-3">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <span className="text-2xl">
                                                        {capsule.isOpen ? '🎁' : '🔒'}
                                                    </span>
                                                    <span
                                                        className={`px-3 py-1 rounded-full text-sm font-semibold ${capsule.isOpen
                                                                ? 'bg-green-500 text-white'
                                                                : 'bg-purple-500 text-white'
                                                            }`}
                                                    >
                                                        {capsule.isOpen ? 'Opened!' : 'Sealed'}
                                                    </span>
                                                </div>

                                                {capsule.isOpen ? (
                                                    <p className="text-white text-lg mb-3 leading-relaxed">
                                                        {capsule.message}
                                                    </p>
                                                ) : (
                                                    <div className="mb-3">
                                                        <p className="text-white/50 italic">
                                                            🤫 Message is sealed, will open when the time comes...
                                                        </p>
                                                    </div>
                                                )}

                                                <div className="text-sm text-white/60 space-y-1">
                                                    <p>
                                                        📅 Created: {formatDate(capsule.createdAt)}
                                                    </p>
                                                    <p>
                                                        🎯 Opens: {formatDate(capsule.openDate)}
                                                    </p>
                                                    {!capsule.isOpen && (
                                                        <p className="text-purple-300 font-semibold">
                                                            ⏰ Time remaining: {getTimeRemaining(capsule.openDate)}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>

                                            <button
                                                onClick={() => deleteCapsule(capsule.id)}
                                                className="ml-4 text-red-400 hover:text-red-300 transition"
                                            >
                                                🗑️
                                            </button>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="text-center mt-12 text-white/50 text-sm">
                    <p>✨ Time Capsule - Your messages to the future</p>
                    <p className="mt-1">Built for Farcaster</p>
                </div>
            </div>
        </div>
    );
}