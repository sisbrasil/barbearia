
import React, { useState, useRef, useEffect } from 'react';
import { RADIO_STREAM_URL } from '../constants';

const PlayIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
    </svg>
);

const PauseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
    </svg>
);

const VolumeUpIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-600 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
    </svg>
);

const VolumeOffIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-600 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" clipRule="evenodd" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
    </svg>
);

const RadioPlayer: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(0.5);
    const [status, setStatus] = useState('Pausado');
    const audioRef = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const handlePlaying = () => { setStatus('Tocando'); setIsPlaying(true); };
        const handlePause = () => { setStatus('Pausado'); setIsPlaying(false); };
        const handleError = () => { setStatus('Erro no stream'); setIsPlaying(false); };
        const handleLoading = () => { setStatus('Carregando...'); };

        audio.addEventListener('playing', handlePlaying);
        audio.addEventListener('pause', handlePause);
        audio.addEventListener('error', handleError);
        audio.addEventListener('stalled', handleLoading);
        audio.addEventListener('waiting', handleLoading);

        // Set initial volume
        audio.volume = volume;

        return () => {
            audio.removeEventListener('playing', handlePlaying);
            audio.removeEventListener('pause', handlePause);
            audio.removeEventListener('error', handleError);
            audio.removeEventListener('stalled', handleLoading);
            audio.removeEventListener('waiting', handleLoading);
        };
    }, []);

    const togglePlayPause = () => {
        const audio = audioRef.current;
        if (!audio) return;
        
        if (audio.paused) {
            audio.play().catch(() => {
                setStatus('Erro ao tocar');
                setIsPlaying(false);
            });
        } else {
            audio.pause();
        }
    };

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVolume = parseFloat(e.target.value);
        setVolume(newVolume);
        if (audioRef.current) {
            audioRef.current.volume = newVolume;
        }
    };

    return (
        <div className="fixed bottom-4 right-4 bg-white/60 dark:bg-slate-800/70 backdrop-blur-md rounded-lg shadow-lg p-3 z-50 flex items-center space-x-3 border border-slate-300 dark:border-slate-700 animate-fade-in">
            <audio ref={audioRef} src={RADIO_STREAM_URL} preload="none" />
            <button
                onClick={togglePlayPause}
                className="p-2 rounded-full bg-amber-500 text-slate-900 hover:bg-amber-400 transition-colors"
                aria-label={isPlaying ? 'Pausar rádio' : 'Tocar rádio'}
            >
                {isPlaying ? <PauseIcon /> : <PlayIcon />}
            </button>
            <div className="flex flex-col">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Rádio Imperial</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 w-24 truncate" title={status}>{status}</span>
                <div className="flex items-center space-x-2 mt-1">
                    {volume > 0 ? <VolumeUpIcon /> : <VolumeOffIcon />}
                    <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={volume}
                        onChange={handleVolumeChange}
                        className="w-24 h-1 bg-slate-300 dark:bg-slate-600 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-amber-500 [&::-webkit-slider-thumb]:rounded-full"
                        aria-label="Volume"
                    />
                </div>
            </div>
        </div>
    );
};

export default RadioPlayer;