import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, ListMusic, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Horizon',
    artist: 'SynthWave AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon1/400/400'
  },
  {
    id: '2',
    title: 'Cyber Drift',
    artist: 'Data Ghost',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/cyber/400/400'
  },
  {
    id: '3',
    title: 'Midnight Grid',
    artist: 'Pulse Architect',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/grid/400/400'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showQueue, setShowQueue] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(err => console.log('Autoplay blocked:', err));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
  };

  return (
    <div className="w-full max-w-[400px] bg-black border-4 border-glitch-magenta p-6 shadow-[4px_4px_0_#00ffff]">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={nextTrack}
      />

      <div className="flex flex-col items-center space-y-6">
        {/* Module Header */}
        <div className="w-full flex justify-between items-center border-b border-glitch-magenta/30 pb-2">
           <span className="text-[10px] font-mono text-glitch-magenta uppercase tracking-tighter animate-pulse">
             // AUDIO_EXTRACTOR
           </span>
           <span className="text-[10px] font-mono text-zinc-600">
             REV_7.8
           </span>
        </div>

        {/* Visualizer Block */}
        <div className="relative w-full aspect-video group bg-black border border-glitch-cyan/30 overflow-hidden">
          <motion.img 
            key={currentTrack.id}
            src={currentTrack.cover} 
            alt={currentTrack.title}
            referrerPolicy="no-referrer"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`w-full h-full object-cover grayscale brightness-50 contrast-150 ${isPlaying ? 'animate-[staticNoise_1s_infinite]' : ''}`}
          />
          <div className="absolute inset-0 bg-glitch-cyan/10 mix-blend-overlay pointer-events-none" />
          
          <div className="absolute inset-0 flex flex-col justify-end p-4">
             <motion.div 
               key={currentTrack.title}
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="bg-black/80 p-2 border-l-2 border-glitch-cyan"
             >
                <h3 className="font-pixel text-[10px] tracking-tighter text-glitch-cyan truncate leading-none mb-1">{currentTrack.title}</h3>
                <p className="text-[8px] text-glitch-magenta font-mono uppercase truncate opacity-70 italic">{currentTrack.artist}</p>
             </motion.div>
          </div>
        </div>

        {/* Binary Waveform Decor */}
        <div className="w-full flex justify-between items-end h-8 gap-0.5">
           {Array.from({ length: 32 }).map((_, i) => (
             <motion.div 
               key={i}
               className={`w-full bg-glitch-cyan/40 ${i % 2 === 0 ? 'bg-glitch-magenta/40' : ''}`}
               animate={{ height: isPlaying ? [2, Math.random() * 32, 2] : 2 }}
               transition={{ repeat: Infinity, duration: 0.1 + Math.random() * 0.4 }}
             />
           ))}
        </div>

        {/* Logic Controls */}
        <div className="flex items-center justify-between w-full font-pixel text-[10px]">
          <button onClick={prevTrack} className="text-zinc-500 hover:text-glitch-cyan transition-colors flex flex-col items-center group">
            <SkipBack size={20} />
            <span className="opacity-0 group-hover:opacity-100 mt-1 cursor-default tracking-tighter">PREV</span>
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-14 h-14 flex items-center justify-center border-4 border-glitch-cyan text-glitch-cyan hover:bg-glitch-cyan hover:text-black transition-all transform active:scale-90"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" style={{ marginLeft: '4px' }} />}
          </button>
          
          <button onClick={nextTrack} className="text-zinc-500 hover:text-glitch-magenta transition-colors flex flex-col items-center group">
            <SkipForward size={20} />
            <span className="opacity-0 group-hover:opacity-100 mt-1 cursor-default tracking-tighter">NEXT</span>
          </button>
        </div>

        {/* Meta Utility */}
        <div className="flex justify-between w-full pt-4 border-t border-glitch-magenta/30">
          <button 
            onClick={() => setShowQueue(!showQueue)}
            className={`font-mono text-[10px] uppercase transition-colors px-2 py-1 ${showQueue ? 'bg-glitch-magenta text-black' : 'text-zinc-500 hover:text-glitch-cyan'}`}
          >
            [QUEUE_ACCESS]
          </button>
          <div className="flex items-center space-x-3 text-zinc-500 font-mono text-[10px]">
             <span>VOL: 70%</span>
             <Volume2 size={16} />
          </div>
        </div>

        {/* Queue Partition */}
        <AnimatePresence>
          {showQueue && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="w-full bg-black/50 border border-glitch-cyan/20"
            >
              <div className="max-h-40 overflow-y-auto scrollbar-hide py-2">
                {DUMMY_TRACKS.map((track, idx) => (
                  <button 
                    key={track.id}
                    onClick={() => setCurrentTrackIndex(idx)}
                    className={`w-full flex items-center p-2 transition-all border-b border-glitch-cyan/5 last:border-0 ${idx === currentTrackIndex ? 'bg-glitch-cyan/10 text-glitch-cyan' : 'text-zinc-700 hover:text-zinc-500'}`}
                  >
                    <span className="font-mono text-[8px] mr-3 opacity-30">0{idx + 1}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-pixel truncate tracking-tighter">{track.title}</p>
                    </div>
                    {idx === currentTrackIndex && (
                      <span className="text-[8px] ml-2 animate-pulse font-mono tracking-tighter">_STREAMING</span>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
