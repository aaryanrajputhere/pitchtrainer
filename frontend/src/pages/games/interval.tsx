import React, { useState, useCallback } from "react";
import {
  audioEngine,
  intervals,
  noteFrequencies,
  type Interval,
  type Note,
} from "../../utils/audio";

interface GameState {
  currentInterval: Interval | null;
  rootNote: Note | null;
  score: number;
  choices: Interval[];
  isPlaying: boolean;
}

const IntervalGame: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    currentInterval: null,
    rootNote: null,
    score: 0,
    choices: [],
    isPlaying: false,
  });

  const generateNewInterval = useCallback(() => {
    // Get random root note
    const rootNotes = Object.keys(noteFrequencies) as Note[];
    const randomRoot = rootNotes[Math.floor(Math.random() * rootNotes.length)];

    // Get random interval
    const intervalNames = Object.keys(intervals) as Interval[];
    const randomInterval =
      intervalNames[Math.floor(Math.random() * intervalNames.length)];

    // Generate 3 random choices + correct answer
    const otherChoices = intervalNames
      .filter((i) => i !== randomInterval)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    const allChoices = [...otherChoices, randomInterval].sort(
      () => Math.random() - 0.5
    );

    setGameState((prev) => ({
      ...prev,
      rootNote: randomRoot,
      currentInterval: randomInterval,
      choices: allChoices,
      isPlaying: true,
    }));

    // Play the interval
    const rootFreq = noteFrequencies[randomRoot];
    const semitones = intervals[randomInterval];
    audioEngine.playInterval(rootFreq, semitones).then(() => {
      setGameState((prev) => ({ ...prev, isPlaying: false }));
    });
  }, []);

  const [selectedGuess, setSelectedGuess] = useState<{ guess: Interval; isCorrect: boolean } | null>(null);

  const handleGuess = async (guess: Interval) => {
    if (gameState.isPlaying || !gameState.currentInterval) return;

    const isCorrect = guess === gameState.currentInterval;
    setSelectedGuess({ guess, isCorrect });

    if (isCorrect) {
      await audioEngine.playWinSound();
      setGameState((prev) => ({
        ...prev,
        score: prev.score + 1,
      }));
    } else {
      await audioEngine.playLoseSound();
    }

    // Show feedback and generate new interval after a short delay
    setTimeout(() => {
      setSelectedGuess(null);
      generateNewInterval();
    }, 1000);
  };

  const replayInterval = () => {
    if (
      gameState.isPlaying ||
      !gameState.rootNote ||
      !gameState.currentInterval
    )
      return;

    const rootFreq = noteFrequencies[gameState.rootNote];
    const semitones = intervals[gameState.currentInterval];

    setGameState((prev) => ({ ...prev, isPlaying: true }));
    audioEngine.playInterval(rootFreq, semitones).then(() => {
      setGameState((prev) => ({ ...prev, isPlaying: false }));
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent">
          Interval Training
        </h1>

        {/* Game Interface */}
        <div className="bg-slate-800 rounded-2xl p-8 shadow-xl">
          <div className="mb-8 text-center">
            <div className="text-2xl font-semibold mb-4">
              Listen to the Interval
            </div>
            <button
              onClick={
                gameState.currentInterval ? replayInterval : generateNewInterval
              }
              disabled={gameState.isPlaying}
              className={`bg-purple-600 hover:bg-purple-500 text-white px-8 py-4 rounded-xl font-medium transition-all duration-300 ${
                gameState.isPlaying ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {gameState.currentInterval ? "Replay Interval" : "Start Game"}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {gameState.choices.map((interval, index) => (
              <button
                key={index}
                onClick={() => handleGuess(interval)}
                disabled={gameState.isPlaying || !gameState.currentInterval || selectedGuess !== null}
                className={`p-4 rounded-lg text-gray-200 transition-all duration-200 transform ${
                  selectedGuess !== null
                    ? interval === gameState.currentInterval
                      ? "bg-green-600 scale-110 animate-bounce" // Correct answer pops and bounces
                      : interval === selectedGuess.guess && !selectedGuess.isCorrect
                      ? "bg-red-600 scale-110 animate-shake" // Wrong answer pops and shakes
                      : "bg-slate-700"
                    : "bg-slate-700 hover:bg-slate-600 hover:scale-105"
                } ${
                  gameState.isPlaying || selectedGuess !== null ? "cursor-not-allowed" : ""
                }`}
              >
                {interval}
              </button>
            ))}
          </div>
        </div>

        {/* Score Section */}
        <div className="mt-8 flex items-center bg-slate-800/50 rounded-xl p-4">
          <div className="text-xl font-semibold text-purple-400">
            Score: {gameState.score}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntervalGame;
