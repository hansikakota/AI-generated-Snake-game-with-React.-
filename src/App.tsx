/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import NeonBackground from './components/NeonBackground';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 md:p-8 space-y-8 lg:space-y-0 lg:space-x-12 lg:flex-row bg-black selection:bg-glitch-cyan selection:text-black">
      <NeonBackground />

      {/* Header with glitch effect */}
      <div className="lg:hidden text-center space-y-2">
        <h1 className="text-4xl font-pixel glitch-text tracking-tighter">PROTO_CORE</h1>
        <p className="text-glitch-magenta font-mono text-xs uppercase tracking-widest">[STATUS: UNSTABLE]</p>
      </div>

      {/* Sidebar: Audio Interface */}
      <motion.div 
        initial={{ filter: 'blur(10px)', opacity: 0 }}
        animate={{ filter: 'blur(0px)', opacity: 1 }}
        transition={{ duration: 1 }}
        className="w-full max-w-[400px] z-20"
      >
        <div className="hidden lg:block mb-10">
          <h1 className="text-6xl font-pixel glitch-text tracking-tighter leading-none mb-2">
            PROTO<br/>TYPE
          </h1>
          <div className="space-y-1 border-l-4 border-glitch-magenta pl-4 py-1">
            <p className="font-mono text-[10px] text-glitch-cyan uppercase tracking-tighter animate-pulse">
              SIGNAL_STRENGTH: 88%
            </p>
            <p className="font-mono text-[10px] text-glitch-magenta uppercase tracking-tighter">
              ENCRYPTION: AES_GLITCH
            </p>
          </div>
        </div>
        <MusicPlayer />
      </motion.div>

      {/* Primary Module: Snake Logic */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 15 }}
        className="z-20 p-4 bg-glitch-bg/80 border-4 border-glitch-cyan shadow-[4px_4px_0_#ff00ff]"
      >
        <div className="mb-2 flex justify-between items-center text-[10px] font-mono text-glitch-cyan/50 italic px-1">
          <span>// ANALYZING_BIOMETRICS...</span>
          <span>S_LOGIC_v0.1</span>
        </div>
        <SnakeGame />
      </motion.div>

      {/* System Readout Decor */}
      <div className="fixed top-4 left-4 hidden xl:block z-50">
         <div className="text-[10px] font-mono text-glitch-cyan/30 flex flex-col space-y-1">
            <span>MEM: 640KB_DETECTED</span>
            <span>OS: GLITCH_KERN_3.1</span>
            <span>USER: h_kota_96</span>
         </div>
      </div>

      <div className="fixed bottom-4 right-4 hidden xl:block z-50">
         <div className="text-[10px] font-mono text-glitch-magenta flex flex-col items-end">
            <span className="animate-pulse">_DATA_STREAM_ACTIVE</span>
            <span className="text-zinc-700">COORD: 35.6895°N, 139.6917°E</span>
         </div>
      </div>
    </div>
  );
}
