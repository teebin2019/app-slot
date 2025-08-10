import { useState } from "react";
import { Sparkles, TrendingUp, Zap } from "lucide-react";

// CSS animations
const glowKeyframes = `
  @keyframes glow {
    0% { box-shadow: 0 0 5px #ff6b6b, 0 0 10px #ff6b6b, 0 0 15px #ff6b6b; }
    50% { box-shadow: 0 0 10px #4ecdc4, 0 0 20px #4ecdc4, 0 0 30px #4ecdc4; }
    100% { box-shadow: 0 0 5px #ff6b6b, 0 0 10px #ff6b6b, 0 0 15px #ff6b6b; }
  }
  
  @keyframes spin {
    0% { transform: translateY(0) rotateX(0deg); }
    25% { transform: translateY(-10px) rotateX(90deg); }
    50% { transform: translateY(-20px) rotateX(180deg); }
    75% { transform: translateY(-10px) rotateX(270deg); }
    100% { transform: translateY(0) rotateX(360deg); }
  }
  
  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
  }
  
  @keyframes jackpot {
    0% { transform: scale(1) rotate(0deg); }
    25% { transform: scale(1.1) rotate(-2deg); }
    50% { transform: scale(1.2) rotate(2deg); }
    75% { transform: scale(1.1) rotate(-1deg); }
    100% { transform: scale(1) rotate(0deg); }
  }
  
  @keyframes sparkle {
    0%, 100% { opacity: 0; transform: scale(0.5) rotate(0deg); }
    50% { opacity: 1; transform: scale(1) rotate(180deg); }
  }
  
  @keyframes rainbow {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
`;

// A list of possible symbols for the slot machine
const symbols = ["🍒", "🍋", "🍇", "🔔", "⭐", "💎"];

function App() {
  // State to hold the current symbols on the reels
  const [slotSymbols, setSlotSymbols] = useState(["🍒", "🍒", "🍒"]);
  // State for the game message (win/lose/spin)
  const [message, setMessage] = useState("กดปุ่มเพื่อเริ่มเล่น! 🎰");
  // State to disable the button while spinning
  const [isSpinning, setIsSpinning] = useState(false);
  // State for win effect
  const [isWinner, setIsWinner] = useState(false);
  // Coins state for gamification
  const [coins, setCoins] = useState(100);
  // Win streak
  const [winStreak, setWinStreak] = useState(0);

  // Function to get a random symbol from the array
  const getRandomSymbol = () => {
    return symbols[Math.floor(Math.random() * symbols.length)];
  };

  // Function to handle the "spin" action
  const handleSpin = () => {
    if (coins < 10) {
      setMessage("เหรียญไม่พอ! รีเซ็ตเกมเพื่อเล่นใหม่ 💰");
      return;
    }

    setIsSpinning(true);
    setIsWinner(false);
    setMessage("🎯 กำลังหมุน...");
    setCoins((prev) => prev - 10);

    // Use a setTimeout to simulate a spinning delay
    setTimeout(() => {
      // Generate 3 random symbols
      const newSymbols = [
        getRandomSymbol(),
        getRandomSymbol(),
        getRandomSymbol(),
      ];
      setSlotSymbols(newSymbols);

      // Check for a winning condition
      if (newSymbols[0] === newSymbols[1] && newSymbols[1] === newSymbols[2]) {
        setIsWinner(true);
        const reward =
          newSymbols[0] === "💎" ? 500 : newSymbols[0] === "⭐" ? 300 : 100;
        setCoins((prev) => prev + reward);
        setWinStreak((prev) => prev + 1);
        setMessage(`🎉 JACKPOT! คุณได้ ${reward} เหรียญ! 🏆`);
      } else if (
        newSymbols[0] === newSymbols[1] ||
        newSymbols[1] === newSymbols[2] ||
        newSymbols[0] === newSymbols[2]
      ) {
        setCoins((prev) => prev + 20);
        setMessage("✨ เกือบแล้ว! ได้ 20 เหรียญ!");
        setWinStreak(0);
      } else {
        setMessage("🎲 ลองใหม่อีกครั้ง!");
        setWinStreak(0);
      }

      setIsSpinning(false);
    }, 1500);
  };

  const resetGame = () => {
    setCoins(100);
    setWinStreak(0);
    setMessage("กดปุ่มเพื่อเริ่มเล่น! 🎰");
    setIsWinner(false);
    setSlotSymbols(["🍒", "🍒", "🍒"]);
  };

  return (
    <>
      <style>{glowKeyframes}</style>
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
        {/* Background sparkles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute text-yellow-300 opacity-30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `sparkle ${2 + Math.random() * 2}s infinite`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            >
              ✨
            </div>
          ))}
        </div>

        <div
          className={`bg-gradient-to-b from-gray-800 to-gray-900 rounded-3xl p-8 shadow-2xl border-4 border-gradient max-w-md w-full relative ${
            isWinner ? "animate-pulse" : ""
          }`}
          style={{
            borderImage:
              "linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #ffeaa7) 1",
            animation: isWinner ? "glow 0.5s infinite" : "none",
          }}
        >
          {/* Header */}
          <div className="text-center mb-6">
            <div className="flex items-center justify-center my-4">
              <Zap className="text-yellow-400 w-8 h-8 mr-2" />
              <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                777 SLOT
              </h1>
              <Zap className="text-yellow-400 w-8 h-8 ml-2" />
            </div>

            {/* Stats Bar */}
            <div className="flex justify-between items-center bg-gray-700 rounded-lg p-3 mb-4">
              <div className="flex items-center">
                <div className="w-6 h-6 bg-yellow-500 rounded-full mr-2"></div>
                <span className="text-yellow-300 font-bold">{coins}</span>
              </div>
              <div className="flex items-center">
                <TrendingUp className="text-green-400 w-5 h-5 mr-1" />
                <span className="text-green-400">{winStreak}</span>
              </div>
              <div className="flex items-center">
                <Sparkles className="text-pink-400 w-5 h-5 mr-1" />
                <span className="text-pink-400">10 💰</span>
              </div>
            </div>
          </div>

          {/* Slot Machine Display */}
          <div className="bg-black rounded-2xl p-6 mb-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>

            <div className="grid grid-cols-3 gap-4 relative z-10">
              {slotSymbols.map((symbol, index) => (
                <div
                  key={index}
                  className={`
                    bg-gradient-to-br from-gray-100 to-white 
                    rounded-xl 
                    flex items-center justify-center 
                    h-20 
                    border-4 
                    ${
                      isWinner
                        ? "border-yellow-400 shadow-lg"
                        : "border-gray-300"
                    }
                    relative
                    transform
                    ${isSpinning ? "animate-bounce" : ""}
                  `}
                  style={{
                    animation: isSpinning
                      ? `spin 0.8s infinite ${index * 0.2}s`
                      : isWinner
                      ? `jackpot 0.6s infinite ${index * 0.1}s`
                      : "none",
                  }}
                >
                  <div
                    className="text-5xl"
                    role="img"
                    aria-label={`Slot ${index + 1}: ${symbol}`}
                  >
                    {symbol}
                  </div>
                  {isWinner && (
                    <div className="absolute inset-0 bg-yellow-400/20 rounded-xl animate-pulse"></div>
                  )}
                </div>
              ))}
            </div>

            {/* Win effect overlay */}
            {isWinner && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-6xl animate-bounce">🎊</div>
              </div>
            )}
          </div>

          {/* Message Display */}
          <div
            className={`text-center mb-6 p-4 rounded-lg min-h-16 flex items-center justify-center ${
              isWinner
                ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white"
                : message.includes("เหรียญไม่พอ")
                ? "bg-gradient-to-r from-red-500 to-pink-500 text-white"
                : "bg-gradient-to-r from-blue-500 to-indigo-500 text-white"
            }`}
          >
            <p className="text-lg font-semibold">{message}</p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleSpin}
              disabled={isSpinning || coins < 10}
              className={`
                w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300
                ${
                  isSpinning || coins < 10
                    ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-pink-500 to-orange-500 text-white hover:from-pink-600 hover:to-orange-600 active:scale-95 shadow-lg hover:shadow-xl"
                }
              `}
              style={{
                backgroundSize: "200% 200%",
                animation:
                  !isSpinning && coins >= 10
                    ? "rainbow 3s ease infinite"
                    : "none",
              }}
            >
              {isSpinning
                ? "🎯 กำลังหมุน..."
                : coins < 10
                ? "เหรียญไม่พอ 💰"
                : "🎰 หมุนเลย! (-10 เหรียญ)"}
            </button>

            {coins < 10 && (
              <button
                onClick={resetGame}
                className="w-full py-3 px-6 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-xl font-bold hover:from-green-600 hover:to-teal-600 transition-all duration-300 active:scale-95"
              >
                🔄 รีเซ็ตเกม
              </button>
            )}
          </div>

          {/* Footer */}
          <div className="text-center mt-6 text-gray-400 text-sm">
            <p>💎 = 500 เหรียญ | ⭐ = 300 เหรียญ | อื่นๆ = 100 เหรียญ</p>
            <p className="mt-1">คู่เดียว = 20 เหรียญ</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
