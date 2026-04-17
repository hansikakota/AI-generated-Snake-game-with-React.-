import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Direction, Point } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const GAME_SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, generateFood]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    if (!isGameOver && !isPaused) {
      gameLoopRef.current = setInterval(moveSnake, GAME_SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [isGameOver, isPaused, moveSnake]);

  return (
    <div className="flex flex-col items-center justify-center space-y-4 font-mono">
      <div className="flex justify-between w-full max-w-[400px] px-2 mb-2 text-xs uppercase tracking-tighter">
        <div className="text-glitch-cyan font-bold italic">
          DATA_HITS: <span className="text-white bg-glitch-cyan/20 px-1 ml-1">{score}</span>
        </div>
        <div className="text-glitch-magenta font-bold">
          [{isPaused ? 'IDLE' : 'IN_STREAM'}]
        </div>
      </div>

      <div 
        className="relative bg-black border-2 border-glitch-cyan overflow-hidden select-none"
        style={{ width: GRID_SIZE * 20, height: GRID_SIZE * 20 }}
      >
        {/* Background Noise layer */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-screen animate-[staticNoise_0.2s_infinite]" 
          style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }} 
        />

        {/* Snake segments */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${segment.x}-${segment.y}-${i}`}
            className={`absolute ${i === 0 ? 'bg-glitch-cyan z-10 shadow-[0_0_8px_#00ffff]' : 'bg-glitch-cyan/40'}`}
            style={{ 
              width: 20, 
              height: 20, 
              left: segment.x * 20, 
              top: segment.y * 20 
            }}
            initial={false}
            animate={{ 
              left: segment.x * 20, 
              top: segment.y * 20,
              skew: i % 3 === 0 ? [0, 5, 0] : 0
            }}
            transition={{ type: 'just' }}
          />
        ))}

        {/* Targeted Fragment (Food) */}
        <motion.div
          className="absolute bg-glitch-magenta shadow-[0_0_10px_#ff00ff]"
          style={{ 
            width: 16, 
            height: 16, 
            left: food.x * 20 + 2, 
            top: food.y * 20 + 2 
          }}
          animate={{ 
            opacity: [1, 0.4, 1],
            scale: [1, 1.1, 0.9, 1],
            x: [0, 2, -2, 0] 
          }}
          transition={{ repeat: Infinity, duration: 0.1 }}
        />

        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div 
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center p-6 text-center z-20 overflow-hidden"
            >
              {isGameOver ? (
                <>
                  <h2 className="text-3xl font-pixel glitch-text text-glitch-magenta mb-4 tracking-tighter">CRITICAL_EXCEPTION</h2>
                  <p className="text-glitch-cyan/60 text-[10px] mb-8 uppercase tracking-widest">Buffer overflow at score {score}</p>
                  <button 
                    onClick={resetGame}
                    className="px-6 py-2 border-2 border-glitch-magenta text-glitch-magenta font-pixel text-[10px] hover:bg-glitch-magenta hover:text-black transition-all"
                  >
                    REBOOT_CORE
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-3xl font-pixel glitch-text text-glitch-cyan mb-4 tracking-tighter">SYS_STANDBY</h2>
                  <p className="text-glitch-magenta/60 text-[10px] mb-8 uppercase tracking-widest">Awaiting interaction sequence...</p>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="px-6 py-2 border-2 border-glitch-cyan text-glitch-cyan font-pixel text-[10px] hover:bg-glitch-cyan hover:text-black transition-all"
                  >
                    EXECUTE_LOGIC
                  </button>
                </>
              )}
              {/* Overlay bars */}
              <div className="absolute top-0 w-full h-1 bg-glitch-cyan/20 animate-pulse" />
              <div className="absolute bottom-0 w-full h-1 bg-glitch-magenta/20 animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
