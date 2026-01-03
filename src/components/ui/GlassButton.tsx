import * as React from "react";
import { cn } from "@/lib/utils";

interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "relative px-10 py-4 rounded-full font-body font-medium text-foreground tracking-wider uppercase text-sm",
          "bg-gradient-to-r from-primary/20 to-primary/10",
          "border border-primary/30 backdrop-blur-sm",
          "transition-all duration-500 ease-out",
          "hover:from-primary/30 hover:to-primary/20 hover:border-primary/50",
          "hover:shadow-[0_0_40px_hsl(var(--glow-primary)/0.4)]",
          "active:scale-[0.98]",
          "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background",
          className
        )}
        {...props}
      >
        <span className="relative z-10">{children}</span>
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-primary/5 to-transparent animate-shimmer bg-[length:200%_100%]" />
      </button>
    );
  }
);

GlassButton.displayName = "GlassButton";

export { GlassButton };
