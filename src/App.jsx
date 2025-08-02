import { useState } from 'react';
import { motion } from 'framer-motion';

const prizes = [
  { name: 'Мишка', stars: 15 },
  { name: 'Роза', stars: 25 },
  { name: 'Ракета', stars: 50 },
];

export default function App() {
  const [stars, setStars] = useState(100);
  const [rolling, setRolling] = useState(false);
  const [prize, setPrize] = useState(null);

  const openCase = () => {
    if (stars < 5 || rolling) return;
    setStars(stars - 5);
    setRolling(true);
    setPrize(null);

    setTimeout(() => {
      const won = prizes[Math.floor(Math.random() * prizes.length)];
      setPrize(won);
      setRolling(false);
    }, 5000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-4">
      <h1 className="text-3xl font-bold mb-4">🎁 Star Case</h1>
      <p className="mb-2">У тебя <b>{stars}</b> ⭐</p>

      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={openCase}
        disabled={rolling || stars < 5}
        className="bg-yellow-400 text-black px-6 py-2 rounded-2xl text-lg font-semibold shadow-lg hover:bg-yellow-300 disabled:opacity-50"
      >
        {rolling ? 'Открываем...' : 'Открыть кейс (5⭐)'}
      </motion.button>

      {rolling && <div className="mt-6 animate-pulse text-lg">Крутится...</div>}

      {prize && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="mt-6 text-center"
        >
          <p className="text-2xl">🎉 Ты выиграл: <b>{prize.name}</b>!</p>
          <p className="text-sm opacity-80">Стоимость: {prize.stars}⭐</p>
        </motion.div>
      )}
    </div>
  );
}
