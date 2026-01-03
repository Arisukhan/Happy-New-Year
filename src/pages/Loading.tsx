import { useEffect, useState, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import BackgroundGlow from "@/components/BackgroundGlow";
import { RotateCcw } from "lucide-react";

const statusMessages = [
  { text: "Saying goodbye to 2025…", duration: 1800 },
  { text: "Wrapping up 2025…", duration: 1800 },
  { text: "Making plans for 2026…", duration: 1800 },
  { text: "Changing a few things…", duration: 1800 },
  { text: "Keeping the fun parts…", duration: 1800 },
  { text: "Getting ready for 2026…", duration: 1800 },
  { text: "Almost there…", duration: 3000 },
];

const Loading = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const name = searchParams.get("name") || "you";
  
  const [progress, setProgress] = useState(0);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [showFinalMessage, setShowFinalMessage] = useState(false);
  const hasPlayedConfetti = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Calculate total duration
  const totalDuration = statusMessages.reduce((acc, msg) => acc + msg.duration, 0);

  // Progress animation
  useEffect(() => {
    const interval = 50;
    const increment = 100 / (totalDuration / interval);
    
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [totalDuration]);

  // Status message cycling with custom durations
  useEffect(() => {
    if (isComplete) return;
    if (currentMessageIndex >= statusMessages.length - 1) return;
    
    const currentDuration = statusMessages[currentMessageIndex].duration;
    const timer = setTimeout(() => {
      setCurrentMessageIndex((prev) => prev + 1);
    }, currentDuration);

    return () => clearTimeout(timer);
  }, [isComplete, currentMessageIndex]);

  const handleReplay = () => {
    navigate(`/?name=${encodeURIComponent(name)}`);
  };

  // Handle completion
  useEffect(() => {
    if (progress >= 100 && !isComplete) {
      setIsComplete(true);
      
      // Delay before showing final message
      setTimeout(() => {
        setShowFinalMessage(true);
        
        // Elegant confetti
        if (!hasPlayedConfetti.current) {
          hasPlayedConfetti.current = true;
          
          // Soft, elegant confetti burst - like falling petals
          const colors = ['#4D7CFE', '#9B8CFF', '#6EE7B7'];
          
          confetti({
            particleCount: 30,
            spread: 50,
            origin: { y: 0.6, x: 0.5 },
            colors,
            shapes: ['circle', 'square'],
            ticks: 200,
            gravity: 0.4,
            scalar: 0.7,
            drift: 0.05,
            opacity: 0.7,
          });

          // Second gentle wave
          setTimeout(() => {
            confetti({
              particleCount: 15,
              spread: 30,
              origin: { y: 0.7, x: 0.3 },
              colors,
              shapes: ['circle', 'square'],
              ticks: 200,
              gravity: 0.35,
              scalar: 0.6,
              opacity: 0.6,
            });
            confetti({
              particleCount: 15,
              spread: 30,
              origin: { y: 0.7, x: 0.7 },
              colors,
              shapes: ['circle', 'square'],
              ticks: 200,
              gravity: 0.35,
              scalar: 0.6,
              opacity: 0.6,
            });
          }, 800);
        }
      }, 800);
    }
  }, [progress, isComplete]);

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-6 py-12 overflow-hidden">
      <BackgroundGlow />
      
      {/* Hidden audio for optional chime */}
      <audio
        ref={audioRef}
        preload="auto"
        src="https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3"
      />

      {/* Background Stars */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(40)].map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute rounded-full bg-foreground/40"
            style={{
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
      
      <div className="w-full max-w-md text-center z-10">
        {!showFinalMessage ? (
          <>
            {/* Title */}
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-foreground mb-12 animate-fade-in">
              Preparing 2026…
            </h1>
            
            {/* Progress Container */}
            <div className="mb-8">
              {/* Progress Bar Background */}
              <div className="h-1 bg-secondary rounded-full overflow-hidden">
                {/* Progress Bar Fill */}
                <div 
                  className="h-full progress-glow rounded-full transition-all duration-100 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              
              {/* Percentage */}
              <p className="font-body text-sm text-muted-foreground mt-4 tracking-wider">
                {Math.round(progress)}%
              </p>
            </div>
            
            {/* Status Message */}
            <div className="h-16 flex items-center justify-center">
              <p 
                key={currentMessageIndex}
                className="font-body text-foreground/80 text-base sm:text-lg font-light animate-fade-in"
              >
                {statusMessages[currentMessageIndex].text}
              </p>
            </div>
          </>
        ) : (
          /* Final Message */
          <div className="animate-fade-up">
            {/* Year badge at top */}
            <p className="font-body text-xs tracking-[0.4em] text-primary/60 uppercase mb-8 opacity-0 animate-fade-in">
              2026
            </p>
            
            {/* Decorative line */}
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent mx-auto mb-10" />
            
            {/* Main greeting */}
            <h1 className="font-display text-4xl sm:text-5xl font-medium text-foreground mb-6">
              Happy New Year,
            </h1>
            
            {/* Subtext */}
            <p className="font-body text-muted-foreground text-base sm:text-lg font-light leading-relaxed opacity-0 animate-fade-in delay-500 max-w-sm mx-auto">
              Another year closer to achieving your dreams.
            </p>
            <p className="font-body text-muted-foreground text-base sm:text-lg font-light mt-4 opacity-0 animate-fade-in delay-700">
              May this year be everything you wish for and more!
            </p>
            <p className="font-body text-muted-foreground text-base sm:text-lg font-light mt-4 opacity-0 animate-fade-in delay-900">
              Keep pushing forward — this year is yours.
            </p>
            
            {/* Decorative line */}
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent mx-auto mt-10" />
          </div>
        )}
      </div>

      {/* Replay Button */}
      {showFinalMessage && (
        <button
          onClick={handleReplay}
          className="absolute bottom-6 right-6 p-3 rounded-full border border-primary text-primary hover:shadow-[0_0_20px_rgba(77,124,254,0.4)] transition-all duration-300 opacity-0 animate-fade-in z-20"
          style={{ animationDelay: '1s', animationFillMode: 'forwards' }}
          aria-label="Replay"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      )}
      
      {/* Ambient floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-0.5 rounded-full bg-primary/20 animate-float"
            style={{
              left: `${10 + i * 11}%`,
              top: `${15 + (i % 4) * 20}%`,
              animationDelay: `${i * 0.6}s`,
              animationDuration: `${6 + i * 0.5}s`,
            }}
          />
        ))}
      </div>
    </main>
  );
};

export default Loading;
