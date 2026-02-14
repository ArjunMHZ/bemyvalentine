import { useState, useEffect } from 'react';
import { Heart, Sparkles, X } from 'lucide-react';
import "./ValentineProposal.css";

type Step = "initial" | "accepted";

interface ButtonPosition {
  x: number;
  y: number;
}

interface FloatingHeart {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
}

interface CelebrationHeart {
  id: number;
  left: number;
  rotation: number;
}

export default function ValentineProposal() {
  const [step, setStep] = useState<Step>('initial');
  const [noButtonPosition, setNoButtonPosition] = useState<ButtonPosition>({ x: 0, y: 0 });
  const [yesButtonSize, setYesButtonSize] = useState(1);
  const [noAttempts, setNoAttempts] = useState(0);
  const [hearts, setHearts] = useState<CelebrationHeart[]>([]);
  const [floatingHearts, setFloatingHearts] = useState<FloatingHeart[]>([]);

  // Generate floating hearts for background
  useEffect(() => {
    const newHearts = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 4,
      size: 20 + Math.random() * 30
    }));
    setFloatingHearts(newHearts);
  }, []);

  // Generate celebration hearts when accepted
  useEffect(() => {
    if (step === 'accepted') {
      const interval = setInterval(() => {
        const newHeart = {
          id: Date.now() + Math.random(),
          left: Math.random() * 100,
          rotation: Math.random() * 360
        };
        setHearts(prev => [...prev, newHeart]);
        
        setTimeout(() => {
          setHearts(prev => prev.filter(h => h.id !== newHeart.id));
        }, 2000);
      }, 150);

      return () => clearInterval(interval);
    }
  }, [step]);

  const handleNoHover = () => {
    const maxX = window.innerWidth - 200;
    const maxY = window.innerHeight - 100;
    
    const newX = Math.random() * maxX - maxX / 2;
    const newY = Math.random() * maxY - maxY / 2;
    
    setNoButtonPosition({ x: newX, y: newY });
    setNoAttempts(prev => prev + 1);
    setYesButtonSize(prev => Math.min(prev + 0.15, 2.5));
  };

  const handleYes = () => {
    setStep('accepted');
  };

  const noButtonMessages = [
    "Wait... think about it! 🤔",
    "Are you sure? 👉👈",
    "Pretty please? 🥺",
    "Don't break my heart! 💔",
    "Give me a chance! ✨",
    "I'll buy you pizza! 🍕",
    "What if I said... PLEASE? 🙏",
    "The Yes button is getting bigger... hint hint! 😏"
  ];

  if (step === 'accepted') {
    return (
      <div className="min-h-screen bg-linear-to-br from-pink-400 via-red-400 to-pink-500 flex items-center justify-center p-4 overflow-hidden relative">
        {/* Celebration hearts */}
        {hearts.map(heart => (
          <div
            key={heart.id}
            className="absolute animate-float-up pointer-events-none"
            style={{
              left: `${heart.left}%`,
              bottom: '-50px',
              transform: `rotate(${heart.rotation}deg)`
            }}
          >
            <Heart className="text-white fill-white" size={40} />
          </div>
        ))}

        {/* Success content */}
        <div className="text-center z-10 animate-scale-in">
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 animate-ping">
              <Heart className="text-white fill-white w-32 h-32 mx-auto opacity-30" />
            </div>
            <Heart className="text-white fill-white w-32 h-32 mx-auto relative animate-heartbeat" />
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 animate-fade-in-up drop-shadow-2xl">
            YESSSS! 🎉
          </h1>
          
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 md:p-12 max-w-2xl shadow-2xl animate-fade-in-up-delay">
            <p className="text-3xl md:text-4xl font-bold text-pink-600 mb-4">
              You just made my day! ❤️
            </p>
            <p className="text-xl md:text-2xl text-gray-700 mb-6">
              I promise to make you smile every single day, bring you snacks when you're hungry, and laugh at all your jokes (even the bad ones) 😄
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-4xl mb-6">
              <span className="animate-bounce">🎈</span>
              <span className="animate-bounce delay-100">💕</span>
              <span className="animate-bounce delay-200">🌟</span>
              <span className="animate-bounce delay-300">💖</span>
              <span className="animate-bounce delay-400">✨</span>
            </div>
            <p className="text-2xl font-semibold text-pink-500 animate-pulse">
              Get ready for the best Valentine's Day ever! 💝
            </p>
          </div>

          <div className="mt-8 animate-fade-in-up-delay-2">
            <Sparkles className="text-yellow-300 w-16 h-16 mx-auto animate-spin-slow" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-pink-300 via-purple-300 to-pink-400 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating background hearts */}
      {floatingHearts.map(heart => (
        <div
          key={heart.id}
          className="absolute animate-float pointer-events-none opacity-20"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`
          }}
        >
          <Heart 
            className="text-white fill-white" 
            size={heart.size}
          />
        </div>
      ))}

      <div className="max-w-2xl w-full text-center z-10">
        {/* Main card */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 mb-8 transform hover:scale-[1.02] transition-transform duration-300">
          {/* Animated heart icon */}
          <div className="relative mb-6 animate-bounce-slow">
            <Heart className="w-24 h-24 md:w-32 md:h-32 mx-auto text-pink-500 fill-pink-500 drop-shadow-lg" />
            <div className="absolute inset-0 animate-ping-slow">
              <Heart className="w-24 h-24 md:w-32 md:h-32 mx-auto text-pink-400 fill-pink-400 opacity-40" />
            </div>
          </div>

          {/* Question */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4 animate-fade-in">
            Will You Be My Valentine? 💝
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-8 animate-fade-in-delay">
            I promise endless adventures, terrible puns, and stealing your fries 🍟
          </p>

          {/* Attempt counter hint */}
          {noAttempts > 0 && (
            <p className="text-lg text-pink-500 mb-6 animate-bounce font-semibold">
              {noButtonMessages[Math.min(noAttempts - 1, noButtonMessages.length - 1)]}
            </p>
          )}

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center min-h-30">
            {/* Yes button - grows with each No attempt */}
            <button
              onClick={handleYes}
              className="bg-linear-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-2xl transform hover:scale-110 transition-all duration-300 animate-pulse-soft"
              style={{
                transform: `scale(${yesButtonSize})`,
                transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
              }}
            >
              <span className="flex items-center gap-2 text-xl md:text-2xl">
                <Heart className="fill-white" size={24} />
                YES! 
                <Heart className="fill-white" size={24} />
              </span>
            </button>

            {/* No button - moves away on hover */}
            <button
              onMouseEnter={handleNoHover}
              onClick={handleNoHover}
              onTouchStart={handleNoHover}
              className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-300 absolute sm:relative"
              style={{
                transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
                transition: 'transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)'
              }}
            >
              <span className="flex items-center gap-2 text-lg">
                <X size={20} />
                No
              </span>
            </button>
          </div>
        </div>

        {/* Fun footer message */}
        <p className="text-white text-lg md:text-xl font-semibold drop-shadow-lg animate-fade-in-delay-2">
          Hint: The "No" button is shy... but the "Yes" button is very friendly! 😉
        </p>
      </div>
    </div>
  );
}