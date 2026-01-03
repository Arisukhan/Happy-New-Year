import { useNavigate, useSearchParams } from "react-router-dom";
import { GlassButton } from "@/components/ui/GlassButton";
import BackgroundGlow from "@/components/BackgroundGlow";

const Index = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const name = searchParams.get("name") || "you";

  const handleOpen = () => {
    navigate(`/loading?name=${encodeURIComponent(name)}`);
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center px-6 py-12 overflow-hidden">
      <BackgroundGlow />
      
      {/* Glass Card */}
      <div className="glass-card p-10 sm:p-14 max-w-md w-full text-center animate-fade-up">
        {/* Decorative top line */}
        <div className="w-12 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent mx-auto mb-8" />
        
        {/* Year */}
        <p className="font-body text-xs tracking-[0.3em] text-muted-foreground uppercase mb-4 opacity-0 animate-fade-in delay-200">
          2025
        </p>
        
        {/* Main Title */}
        <h1 className="font-display text-4xl sm:text-5xl font-medium text-foreground mb-6 opacity-0 animate-fade-in delay-300">
          Happy New Year
        </h1>
        
        {/* CTA Button */}
        <div className="opacity-0 animate-fade-in delay-700">
          <GlassButton onClick={handleOpen}>
            Open
          </GlassButton>
        </div>
        
        {/* Decorative bottom line */}
        <div className="w-12 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent mx-auto mt-10" />
      </div>
      
      {/* Subtle floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/30 animate-float"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${5 + i}s`,
            }}
          />
        ))}
      </div>
    </main>
  );
};

export default Index;
